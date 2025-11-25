import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '@/types/product';
import { toast } from 'sonner';

export interface ShippingInfo {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    district: string;
    ward: string;
    note?: string;
}

interface CartState {
    items: CartItem[];
    shippingInfo: ShippingInfo | null;
    paymentMethod: string | null;
    addItem: (product: Product, quantity?: number, size?: string) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    setShippingInfo: (info: ShippingInfo) => void;
    setPaymentMethod: (method: string) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getSubtotal: () => number;
    getTotal: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            shippingInfo: null,
            paymentMethod: null,

            addItem: (product, quantity = 1, size = "Vừa 8\"") => {
                const currentItems = get().items;
                const existingItem = currentItems.find(
                    (item) => item.id === product.id && item.selectedSize === size
                );

                if (existingItem) {
                    set({
                        items: currentItems.map((item) =>
                            item.id === product.id && item.selectedSize === size
                                ? { ...item, quantity: item.quantity + quantity }
                                : item
                        ),
                    });
                    toast.success(`Đã cập nhật số lượng cho ${product.name}`);
                } else {
                    set({
                        items: [...currentItems, { ...product, quantity, selectedSize: size }],
                    });
                    toast.success(`Đã thêm ${product.name} vào giỏ hàng`);
                }
            },

            removeItem: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== productId),
                }));
                toast.info("Đã xóa sản phẩm khỏi giỏ hàng");
            },

            updateQuantity: (productId, quantity) => {
                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === productId ? { ...item, quantity } : item
                    ),
                }));
            },

            setShippingInfo: (info) => set({ shippingInfo: info }),
            setPaymentMethod: (method) => set({ paymentMethod: method }),

            clearCart: () => {
                set({ items: [], shippingInfo: null, paymentMethod: null });
                // toast.success("Đã xóa toàn bộ giỏ hàng"); // Optional: don't show toast on order success clear
            },

            getTotalItems: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getSubtotal: () => {
                return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
            },

            getTotal: () => {
                const subtotal = get().getSubtotal();
                const shipping = subtotal > 500000 ? 0 : 30000; // Free shipping > 500k
                return subtotal + shipping;
            }
        }),
        {
            name: 'cart-storage',
        }
    )
);
