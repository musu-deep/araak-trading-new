import { Link } from "@tanstack/react-router";
import { Search, ShoppingCart, Heart, User, Phone, MapPin, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORIES, COMPANY } from "@/lib/araak-data";
import logo from "@/assets/araak-logo.png";

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
<header
  className={`
    fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500
    ${
      scrolled
        ? "bg-white/90 backdrop-blur-xl border-border shadow-xl"
        : "bg-white/10 backdrop-blur-md border-white/20 shadow-none"
    }
  `}
>
      {/* Top utility bar */}
      <div className={`${scrolled ? "bg-secondary text-secondary-foreground" : "bg-secondary/85 text-secondary-foreground"} text-xs`}>
        <div className="container mx-auto px-4 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> التوصيل إلى: <strong>جدة مجاناً</strong>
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
      <div className="container mx-auto px-4 py-3 grid grid-cols-[220px_1fr_170px] items-center gap-5">
        <Link to="/" className="flex items-center justify-start shrink-0" aria-label="أراك التجارية">
          <img src={logo} alt="أراك التجارية" width={170} height={52} className="h-11 md:h-13 w-auto" />
        </Link>

        <div className="w-full max-w-4xl mx-auto">
          <div className="flex border-2 border-primary rounded-lg overflow-hidden bg-white/85 backdrop-blur-md shadow-sm">
            <select className="px-3 text-sm bg-muted/80 border-l border-border outline-none hidden sm:block min-w-32">
              <option>كل الأقسام</option>
              {CATEGORIES.slice(0, 8).map((c) => (
                <option key={c.slug}>{c.name}</option>
              ))}
            </select>

            <input
              type="search"
              placeholder="ابحث عن منتج، ماركة، أو فئة..."
              className="flex-1 px-3 py-2.5 text-sm outline-none bg-transparent"
            />

            <button className="px-5 bg-primary text-primary-foreground hover:bg-[var(--primary-dark)] transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <button className="relative p-2.5 hover:bg-muted rounded-lg transition-colors" aria-label="المفضلة">
            <Heart className="w-5 h-5 text-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] rounded-full bg-primary text-primary-foreground flex items-center justify-center">0</span>
          </button>

          <button className="relative p-2.5 hover:bg-muted rounded-lg transition-colors" aria-label="السلة">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] rounded-full bg-primary text-primary-foreground flex items-center justify-center">0</span>
          </button>

          <button className="p-2.5 hover:bg-muted rounded-lg transition-colors hidden sm:block" aria-label="حسابي">
            <User className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      {/* Nav bar */}
      <nav className={`${scrolled ? "bg-card/90" : "bg-white/45"} border-t border-border/70 backdrop-blur-lg`}>
        <div className="container mx-auto px-4 flex items-center gap-1 h-11 text-sm relative">
          <button
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
            className="flex items-center gap-2 px-5 h-full bg-primary text-primary-foreground font-semibold rounded-t-md"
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
              className="absolute top-full right-0 w-80 bg-card border border-border rounded-b-lg shadow-xl py-2 max-h-[70vh] overflow-y-auto z-50"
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