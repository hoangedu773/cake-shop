import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/shared/section-heading";

export default function AboutSection() {
    return (
        <section className="py-16 sm:py-24 bg-white dark:bg-card-dark">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                    {/* Image Side */}
                    <div className="relative w-full aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden shadow-xl group">
                        <Image
                            src="/assets/images/image011.jpg"
                            alt="Không gian tiệm bánh Sweet Bakery"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                    </div>

                    {/* Text Side */}
                    <div className="flex flex-col items-start text-left">
                        <SectionHeading
                            title="Câu Chuyện Của Chúng Tôi"
                            subtitle="Về Sweet Bakery"
                            center={false}
                            className="mb-6"
                        />

                        <div className="space-y-6 text-text-light/80 dark:text-text-dark/80 leading-relaxed">
                            <p>
                                Tại <strong>Sweet Bakery</strong>, chúng tôi tin rằng mỗi chiếc bánh không chỉ là một món tráng miệng,
                                mà còn là một tác phẩm nghệ thuật, một câu chuyện ngọt ngào được tạo nên từ đam mê,
                                sự tỉ mỉ và những nguyên liệu tinh tuý nhất.
                            </p>
                            <p>
                                Hành trình của chúng tôi bắt đầu từ căn bếp nhỏ, với tình yêu dành cho nghệ thuật làm bánh
                                và khát khao mang đến những khoảnh khắc hạnh phúc cho mọi người. Mỗi ngày, chúng tôi
                                đều nỗ lực để tạo ra những hương vị mới mẻ, độc đáo nhưng vẫn giữ trọn vẹn nét tinh tế truyền thống.
                            </p>
                        </div>

                        <Link
                            href="/about"
                            className="mt-8 flex items-center justify-center h-12 px-8 bg-primary text-white rounded-full text-base font-bold shadow-lg hover:bg-primary/90 transition-all transform hover:scale-105"
                        >
                            Tìm Hiểu Thêm
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
