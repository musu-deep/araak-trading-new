import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { COMPANY, BRANCHES, CATEGORIES } from "@/lib/araak-data";
import logo from "@/assets/araak-logo.png";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-16">
      <div className="container mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-4 inline-block bg-white/95 rounded-lg p-3">
            <img src={logo} alt={COMPANY.name} width={160} height={48} className="h-12 w-auto" />
          </div>
          <div className="text-xs opacity-70 mb-2">{COMPANY.domain}</div>
          <p className="text-sm opacity-80 leading-relaxed">{COMPANY.tagline}</p>
          <div className="flex gap-3 mt-4">
            <a href="#" aria-label="فيسبوك" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" aria-label="انستجرام" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" aria-label="تويتر" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4">الأقسام</h3>
          <ul className="space-y-2 text-sm opacity-80">
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to="/category/$slug" params={{ slug: c.slug }} className="hover:text-primary transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">روابط مهمة</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/about" className="hover:text-primary">عن الشركة</Link></li>
            <li><Link to="/branches" className="hover:text-primary">فروعنا</Link></li>
            <li><Link to="/contact" className="hover:text-primary">تواصل معنا</Link></li>
            <li><a href="#" className="hover:text-primary">سياسة الاستبدال</a></li>
            <li><a href="#" className="hover:text-primary">الشحن والتوصيل</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">تواصل معنا</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> {COMPANY.phone}</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> {COMPANY.email}</li>
            {BRANCHES.map((b) => (
              <li key={b.city} className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span><strong>{b.city}:</strong> {b.address}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">
        © {new Date().getFullYear()} {COMPANY.name} — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}