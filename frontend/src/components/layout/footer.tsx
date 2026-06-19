import Link from "next/link";
import { Car, Globe, Share2, Phone, Mail, MapPin } from "lucide-react";

const footerLinks = {
  platform: [
    { href: "/cars", label: "Bütün elanlar" },
    { href: "/brands", label: "Markalar" },
    { href: "/dealers", label: "Salonlar" },
    { href: "/create-car", label: "Elan yerləşdir" },
  ],
  support: [
    { href: "/about", label: "Haqqımızda" },
    { href: "/contact", label: "Əlaqə" },
    { href: "/faq", label: "Tez-tez verilən suallar" },
    { href: "/blog", label: "Bloq" },
  ],
  legal: [
    { href: "/privacy", label: "Məxfilik siyasəti" },
    { href: "/terms", label: "İstifadə şərtləri" },
    { href: "/cookies", label: "Kuki siyasəti" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-950" role="contentinfo">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-gray-900 dark:text-white mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                <Car className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg">
                Auto<span className="text-blue-600">Bazar</span>
                <span className="text-gray-400">.az</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs leading-relaxed">
              Azərbaycanın ən böyük avtomobil bazarı. AI qiymət analizi ilə ən yaxşı sövdəni tapın.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://instagram.com/autobizmarket"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 text-gray-600 hover:bg-pink-100 hover:text-pink-600 transition-colors dark:bg-gray-800 dark:text-gray-400"
                aria-label="Instagram"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com/autobizmarket"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-200 text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors dark:bg-gray-800 dark:text-gray-400"
                aria-label="Facebook"
              >
                <Share2 className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <a href="tel:+994125550000" className="flex items-center gap-2 hover:text-gray-700 transition-colors">
                <Phone className="h-3.5 w-3.5" />
                +994 12 555 00 00
              </a>
              <a href="mailto:info@autobizmarket.az" className="flex items-center gap-2 hover:text-gray-700 transition-colors">
                <Mail className="h-3.5 w-3.5" />
                info@autobizmarket.az
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" />
                Bakı, Azərbaycan
              </p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Platforma</h3>
            <ul className="space-y-2">
              {footerLinks.platform.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Dəstək</h3>
            <ul className="space-y-2">
              {footerLinks.support.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Hüquqi</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} AutoBazar.az — Bütün hüquqlar qorunur.
          </p>
          <p className="text-xs text-gray-400">
            🇦🇿 Azərbaycanda hazırlanmışdır
          </p>
        </div>
      </div>
    </footer>
  );
}
