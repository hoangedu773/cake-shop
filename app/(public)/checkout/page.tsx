"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/stores/cart-store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Loader2, CheckCircle2, CreditCard, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { createOrder } from "@/lib/actions/orders";

// --- Validation Schemas ---
const shippingSchema = z.object({
    fullName: z.string().min(2, "Vui lòng nhập họ tên đầy đủ"),
    phone: z.string().min(10, "Số điện thoại không hợp lệ"),
    address: z.string().min(5, "Vui lòng nhập địa chỉ chi tiết"),
    city: z.string().min(1, "Vui lòng chọn Tỉnh/Thành phố"),
    district: z.string().min(1, "Vui lòng chọn Quận/Huyện"),
    ward: z.string().min(1, "Vui lòng chọn Phường/Xã"),
    note: z.string().optional(),
});

type ShippingFormData = z.infer<typeof shippingSchema>;

// --- Components ---
const Steps = ({ currentStep }: { currentStep: number }) => {
    const steps = [
        { id: 1, title: "Giao Hàng", icon: Truck },
        { id: 2, title: "Thanh Toán", icon: CreditCard },
        { id: 3, title: "Xác Nhận", icon: CheckCircle2 },
    ];

    return (
        <div className="flex justify-center mb-8">
            <div className="flex items-center w-full max-w-2xl">
                {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center w-full last:w-auto">
                        <div className="flex flex-col items-center relative">
                            <div
                                className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors z-10 bg-white dark:bg-background-dark",
                                    currentStep >= step.id
                                        ? "border-primary bg-primary text-white"
                                        : "border-gray-300 text-gray-300"
                                )}
                            >
                                <step.icon className="w-5 h-5" />
                            </div>
                            <span
                                className={cn(
                                    "absolute -bottom-6 text-xs font-medium whitespace-nowrap transition-colors",
                                    currentStep >= step.id
                                        ? "text-primary"
                                        : "text-gray-400"
                                )}
                            >
                                {step.title}
                            </span>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={cn(
                                    "flex-1 h-0.5 mx-4 transition-colors",
                                    currentStep > step.id ? "bg-primary" : "bg-gray-200"
                                )}
                            />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default function CheckoutPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const { items, getTotal, shippingInfo, setShippingInfo, clearCart } = useCartStore();
    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Redirect if not logged in or cart empty
    useEffect(() => {
        if (status === "unauthenticated") {
            toast.error("Vui lòng đăng nhập để thanh toán");
            router.push("/login?callbackUrl=/checkout");
        } else if (items.length === 0) {
            router.push("/cart");
        }
    }, [status, items, router]);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ShippingFormData>({
        resolver: zodResolver(shippingSchema),
        defaultValues: shippingInfo || {
            fullName: session?.user?.name || "",
            phone: "",
            address: "",
            city: "",
            district: "",
            ward: "",
            note: "",
        },
    });

    const onShippingSubmit = (data: ShippingFormData) => {
        setShippingInfo(data);
        setStep(2);
    };

    const handlePlaceOrder = async () => {
        if (!shippingInfo || !session?.user?.id) return;

        setIsSubmitting(true);
        try {
            const result = await createOrder({
                items,
                shippingInfo,
                paymentMethod,
                userId: session.user.id,
                total: getTotal(),
            });

            if (result.success) {
                clearCart();
                toast.success("Đặt hàng thành công!");
                router.push(`/orders/${result.orderId}/success`);
            } else {
                toast.error("Đặt hàng thất bại. Vui lòng thử lại.");
            }
        } catch (error) {
            toast.error("Có lỗi xảy ra.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (status === "loading" || items.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-bold text-center mb-8 font-heading text-primary">
                Thanh Toán
            </h1>

            <Steps currentStep={step} />

            <div className="mt-12 grid gap-8 md:grid-cols-3">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-6">
                    {step === 1 && (
                        <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <h2 className="text-xl font-bold mb-4">Thông Tin Giao Hàng</h2>
                            <form id="shipping-form" onSubmit={handleSubmit(onShippingSubmit)} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Họ và tên</label>
                                        <input
                                            {...register("fullName")}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                            placeholder="Nguyễn Văn A"
                                        />
                                        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Số điện thoại</label>
                                        <input
                                            {...register("phone")}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                            placeholder="0901234567"
                                        />
                                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Địa chỉ cụ thể</label>
                                    <input
                                        {...register("address")}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        placeholder="Số nhà, tên đường"
                                    />
                                    {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Tỉnh/Thành phố</label>
                                        <select
                                            {...register("city")}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        >
                                            <option value="">Chọn Tỉnh/TP</option>
                                            <option value="Hồ Chí Minh">Hồ Chí Minh</option>
                                            <option value="Hà Nội">Hà Nội</option>
                                            {/* Add more options */}
                                        </select>
                                        {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Quận/Huyện</label>
                                        <select
                                            {...register("district")}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        >
                                            <option value="">Chọn Quận/Huyện</option>
                                            <option value="Quận 1">Quận 1</option>
                                            <option value="Quận 2">Quận 2</option>
                                            {/* Add more options */}
                                        </select>
                                        {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Phường/Xã</label>
                                        <select
                                            {...register("ward")}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        >
                                            <option value="">Chọn Phường/Xã</option>
                                            <option value="Phường Bến Nghé">Phường Bến Nghé</option>
                                            {/* Add more options */}
                                        </select>
                                        {errors.ward && <p className="text-red-500 text-sm mt-1">{errors.ward.message}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Ghi chú (Tùy chọn)</label>
                                    <textarea
                                        {...register("note")}
                                        rows={3}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                        placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn."
                                    />
                                </div>
                            </form>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <h2 className="text-xl font-bold mb-4">Phương Thức Thanh Toán</h2>
                            <div className="space-y-4">
                                <label className={cn(
                                    "flex items-center p-4 border rounded-xl cursor-pointer transition-all",
                                    paymentMethod === "cod" ? "border-primary bg-primary/5" : "border-gray-200 dark:border-gray-700"
                                )}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cod"
                                        checked={paymentMethod === "cod"}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="w-4 h-4 text-primary focus:ring-primary"
                                    />
                                    <div className="ml-4">
                                        <span className="block font-medium">Thanh toán khi nhận hàng (COD)</span>
                                        <span className="text-sm text-gray-500">Thanh toán tiền mặt cho shipper khi nhận hàng.</span>
                                    </div>
                                </label>

                                <label className={cn(
                                    "flex items-center p-4 border rounded-xl cursor-pointer transition-all",
                                    paymentMethod === "bank_transfer" ? "border-primary bg-primary/5" : "border-gray-200 dark:border-gray-700"
                                )}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="bank_transfer"
                                        checked={paymentMethod === "bank_transfer"}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="w-4 h-4 text-primary focus:ring-primary"
                                    />
                                    <div className="ml-4">
                                        <span className="block font-medium">Chuyển khoản ngân hàng</span>
                                        <span className="text-sm text-gray-500">Chuyển khoản qua QR Code hoặc số tài khoản.</span>
                                    </div>
                                </label>

                                <label className={cn(
                                    "flex items-center p-4 border rounded-xl cursor-pointer transition-all",
                                    paymentMethod === "vnpay" ? "border-primary bg-primary/5" : "border-gray-200 dark:border-gray-700"
                                )}>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="vnpay"
                                        checked={paymentMethod === "vnpay"}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        className="w-4 h-4 text-primary focus:ring-primary"
                                    />
                                    <div className="ml-4">
                                        <span className="block font-medium">VNPAY QR</span>
                                        <span className="text-sm text-gray-500">Thanh toán qua cổng VNPAY (ATM/Visa/MasterCard/QR).</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                            <h2 className="text-xl font-bold mb-4">Xác Nhận Đơn Hàng</h2>
                            <div className="space-y-6">
                                <div className="border-b pb-4 dark:border-gray-700">
                                    <h3 className="font-medium mb-2 text-gray-500">Thông tin giao hàng</h3>
                                    <p className="font-bold">{shippingInfo?.fullName}</p>
                                    <p>{shippingInfo?.phone}</p>
                                    <p>{shippingInfo?.address}, {shippingInfo?.ward}, {shippingInfo?.district}, {shippingInfo?.city}</p>
                                    {shippingInfo?.note && <p className="text-sm text-gray-500 mt-1">Ghi chú: {shippingInfo.note}</p>}
                                </div>
                                <div>
                                    <h3 className="font-medium mb-2 text-gray-500">Phương thức thanh toán</h3>
                                    <p className="font-bold">
                                        {paymentMethod === "cod" && "Thanh toán khi nhận hàng (COD)"}
                                        {paymentMethod === "bank_transfer" && "Chuyển khoản ngân hàng"}
                                        {paymentMethod === "vnpay" && "VNPAY QR"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between mt-8">
                        {step > 1 ? (
                            <button
                                onClick={() => setStep(step - 1)}
                                className="px-6 py-2 border border-gray-300 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                            >
                                Quay lại
                            </button>
                        ) : (
                            <div />
                        )}

                        {step === 1 && (
                            <button
                                form="shipping-form"
                                type="submit"
                                className="px-8 py-2 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors"
                            >
                                Tiếp tục
                            </button>
                        )}

                        {step === 2 && (
                            <button
                                onClick={() => setStep(3)}
                                className="px-8 py-2 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors"
                            >
                                Tiếp tục
                            </button>
                        )}

                        {step === 3 && (
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isSubmitting}
                                className="px-8 py-2 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors disabled:opacity-70 flex items-center gap-2"
                            >
                                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                                Đặt Hàng
                            </button>
                        )}
                    </div>
                </div>

                {/* Order Summary Sidebar */}
                <div className="md:col-span-1">
                    <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
                        <h3 className="text-lg font-bold mb-4">Đơn Hàng Của Bạn</h3>
                        <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                            {items.map((item) => (
                                <div key={`${item.id}-${item.selectedSize}`} className="flex gap-3">
                                    <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                                        <span className="absolute top-0 right-0 bg-primary text-white text-xs w-5 h-5 flex items-center justify-center rounded-bl-md font-bold">
                                            {item.quantity}
                                        </span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-medium truncate">{item.name}</h4>
                                        <p className="text-xs text-gray-500">{item.selectedSize}</p>
                                        <p className="text-sm font-bold text-primary">
                                            {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(item.price * item.quantity)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-2 border-t pt-4 dark:border-gray-700">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Tạm tính</span>
                                <span className="font-medium">
                                    {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(items.reduce((acc, item) => acc + item.price * item.quantity, 0))}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Phí vận chuyển</span>
                                <span className="font-medium">
                                    {getTotal() > 500000 ? "Miễn phí" : "30.000 ₫"}
                                </span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-2 border-t dark:border-gray-700">
                                <span>Tổng cộng</span>
                                <span className="text-primary">
                                    {new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(getTotal())}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
