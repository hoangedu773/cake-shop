import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="relative min-h-[calc(100vh-80px)] md:min-h-[600px] flex items-center justify-center text-center px-4 py-16 overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 bg-background-light dark:bg-background-dark">
                <Image
                    src="/assets/images/image013.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover opacity-20 dark:opacity-10"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent dark:from-primary/10" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-6 max-w-4xl mx-auto animate-in fade-in zoom-in duration-1000">
                <span className="text-primary font-bold text-lg md:text-xl tracking-widest uppercase">
                    Sweet Bakery
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-text-light dark:text-text-dark leading-tight">
                    Nơi Mỗi Chiếc Bánh <br className="hidden md:block" />
                    <span className="text-primary">Kể Một Câu Chuyện</span>
                </h1>
                <p className="text-base md:text-lg text-text-light/80 dark:text-text-dark/80 max-w-2xl leading-relaxed">
                    Được làm thủ công với tất cả tình yêu và những nguyên liệu tươi ngon nhất.
                    Hãy để chúng tôi mang đến sự ngọt ngào cho những khoảnh khắc đặc biệt của bạn.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <Link
                        href="/products"
                        className="flex items-center justify-center h-12 px-8 bg-primary text-white rounded-full text-base font-bold shadow-lg hover:bg-primary/90 transition-all transform hover:scale-105 hover:shadow-xl"
                    >
                        Khám Phá Menu
                    </Link>
                    <Link
                        href="/contact"
                        className="flex items-center justify-center h-12 px-8 bg-white dark:bg-white/10 text-text-light dark:text-text-dark border border-gray-200 dark:border-gray-700 rounded-full text-base font-bold shadow-md hover:bg-gray-50 dark:hover:bg-white/20 transition-all transform hover:scale-105"
                    >
                        Đặt Bánh Ngay
                    </Link>
                </div>
            </div>
        </section>
    );
}
