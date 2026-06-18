import { Link } from "@tanstack/react-router";
import { Search, ShoppingCart, Heart, User, Phone, MapPin, Menu } from "lucide-react";
import { useState } from "react";
import { CATEGORIES, COMPANY } from "@/lib/araak-data";
import logo from "@/assets/araak-logo.png";

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border shadow-sm">
      {/* Top utility bar */}
      <div className="bg-secondary text-secondary-foreground text-xs">
        <div className="container mx-auto px-4 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> التوصيل إلى: <strong>الرياض</strong>
            </span>
            <span className="hidden md:inline opacity-70">شحن لجميع مدن المملكة</span>
          </div>
          <div className="flex items-center gap-3">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Phone className="w-3.5 h-3.5" /> {COMPANY.phone}
            </a>
            <span className="opacity-50 hidden md:inline">|</span>
            <span className="hidden md:inline">EN</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="container mx-auto px-4 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="أراك التجارية">
          <img src={logo} alt="أراك التجارية" width={160} height={48} className="h-10 md:h-12 w-auto" />
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-2xl">
          <div className="flex border-2 border-primary rounded-md overflow-hidden bg-card">
            <select className="px-3 text-sm bg-muted border-l border-border outline-none hidden sm:block">
              <option>كل الأقسام</option>
              {CATEGORIES.slice(0, 8).map((c) => (
                <option key={c.slug}>{c.name}</option>
              ))}
            </select>
            <input
              type="search"
              placeholder="ابحث عن منتج، ماركة، أو فئة..."
              className="flex-1 px-3 py-2 text-sm outline-none bg-transparent"
            />
            <button className="px-4 bg-primary text-primary-foreground hover:bg-[var(--primary-dark)] transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button className="relative p-2 hover:bg-muted rounded-md transition-colors" aria-label="المفضلة">
            <Heart className="w-5 h-5 text-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] rounded-full bg-primary text-primary-foreground flex items-center justify-center">0</span>
          </button>
          <button className="relative p-2 hover:bg-muted rounded-md transition-colors" aria-label="السلة">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] rounded-full bg-primary text-primary-foreground flex items-center justify-center">0</span>
          </button>
          <button className="p-2 hover:bg-muted rounded-md transition-colors hidden sm:block" aria-label="حسابي">
            <User className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="border-t border-border bg-card">
        <div className="container mx-auto px-4 flex items-center gap-1 h-11 text-sm relative">
          <button
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
            className="flex items-center gap-2 px-4 h-full bg-primary text-primary-foreground font-semibold -mr-4 sm:mr-0"
          >
            <Menu className="w-4 h-4" /> تصفح الأقسام
          </button>
          <Link to="/" className="px-4 hover:text-primary transition-colors font-medium">الرئيسية</Link>
          <Link to="/" hash="offers" className="px-4 hover:text-primary transition-colors font-medium flex items-center gap-1">
            🔥 العروض
          </Link>
          <Link to="/about" className="px-4 hover:text-primary transition-colors font-medium hidden md:block">عن أراك</Link>
          <Link to="/branches" className="px-4 hover:text-primary transition-colors font-medium hidden md:block">فروعنا</Link>
          <Link to="/contact" className="px-4 hover:text-primary transition-colors font-medium hidden md:block">تواصل معنا</Link>

          {megaOpen && (
            <div
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
              className="absolute top-full right-0 w-80 bg-card border border-border rounded-b-lg shadow-xl py-2 max-h-[70vh] overflow-y-auto"
            >
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="block px-4 py-2 text-sm hover:bg-muted hover:text-primary transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}