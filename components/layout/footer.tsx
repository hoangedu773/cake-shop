import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-background-light dark:bg-background-dark border-t border-primary/20 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Cột 1: Về chúng tôi */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-heading font-bold text-primary">Sweet Bakery</h3>
                        <p className="text-text-light/80 dark:text-text-dark/80 text-sm leading-relaxed">
                            Nơi mỗi chiếc bánh là một tác phẩm nghệ thuật, được làm từ những nguyên liệu tươi ngon nhất và tình yêu nồng nàn của người thợ làm bánh.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="text-text-light/60 dark:text-text-dark/60 hover:text-primary transition-colors">
                                <Facebook className="size-5" />
                            </a>
                            <a href="#" className="text-text-light/60 dark:text-text-dark/60 hover:text-primary transition-colors">
                                <Instagram className="size-5" />
                            </a>
                            <a href="#" className="text-text-light/60 dark:text-text-dark/60 hover:text-primary transition-colors">
                                <Twitter className="size-5" />
                            </a>
                        </div>
                    </div>

                    {/* Cột 2: Sản phẩm */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-text-light dark:text-text-dark">Sản Phẩm</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/products/birthday-cake" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Bánh Sinh Nhật
                                </Link>
                            </li>
                            <li>
                                <Link href="/products/wedding-cake" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Bánh Cưới
                                </Link>
                            </li>
                            <li>
                                <Link href="/products/cookies" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Cookies & Macarons
                                </Link>
                            </li>
                            <li>
                                <Link href="/products/cupcakes" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Cupcakes
                                </Link>
                            </li>
                            <li>
                                <Link href="/products/seasonal" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Bánh Theo Mùa
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 3: Hỗ trợ */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-text-light dark:text-text-dark">Hỗ Trợ Khách Hàng</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/faq" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Câu Hỏi Thường Gặp
                                </Link>
                            </li>
                            <li>
                                <Link href="/shipping" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Chính Sách Giao Hàng
                                </Link>
                            </li>
                            <li>
                                <Link href="/returns" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Chính Sách Đổi Trả
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Bảo Mật Thông Tin
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-text-light/80 dark:text-text-dark/80 hover:text-primary transition-colors">
                                    Liên Hệ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Cột 4: Liên hệ & Newsletter */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-text-light dark:text-text-dark">Liên Hệ</h4>
                        <ul className="space-y-4 text-sm mb-6">
                            <li className="flex items-start gap-3 text-text-light/80 dark:text-text-dark/80">
                                <MapPin className="size-5 text-primary shrink-0" />
                                <span>123 Đường Bánh Ngọt, Quận 1, TP. Hồ Chí Minh</span>
                            </li>
                            <li className="flex items-center gap-3 text-text-light/80 dark:text-text-dark/80">
                                <Phone className="size-5 text-primary shrink-0" />
                                <span>(028) 1234 5678</span>
                            </li>
                            <li className="flex items-center gap-3 text-text-light/80 dark:text-text-dark/80">
                                <Mail className="size-5 text-primary shrink-0" />
                                <span>hello@sweetbakery.com</span>
                            </li>
                        </ul>
                        <div>
                            <h5 className="font-bold mb-2 text-sm text-text-light dark:text-text-dark">Đăng ký nhận tin</h5>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Email của bạn..."
                                    className="flex-1 bg-white/50 dark:bg-white/10 border border-primary/20 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-primary"
                                />
                                <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">
                                    Gửi
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-primary/10 pt-8 text-center">
                    <p className="text-sm text-text-light/60 dark:text-text-dark/60">
                        &copy; {new Date().getFullYear()} Sweet Bakery. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
