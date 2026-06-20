import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { ProductCard } from "@/components/site/ProductCard";
import { QUICK_CATEGORIES, BRANDS, PRODUCTS, COMPANY } from "@/lib/araak-data";
import { useEffect, useState } from "react";
import heroSlide1 from "@/assets/hero-slide-1.png";
import heroSlide2 from "@/assets/hero-slide-2.png";
import heroSlide3 from "@/assets/hero-slide-3.png";
import heroSlide4 from "@/assets/hero-slide-4.png";
import heroSlide5 from "@/assets/hero-slide-5.png";
import heroWelding from "@/assets/hero-welding.jpg";
import bannerGenerators from "@/assets/banner-generators.jpg";
import bannerConstruction from "@/assets/banner-construction.jpg";
import bannerPowertools from "@/assets/banner-powertools.jpg";
import { ChevronLeft, Truck, ShieldCheck, Headset, CreditCard, Building2, PackageCheck, Factory, MapPinned } from "lucide-react";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "اراك التجارية — معدات بناء وديكور وأدوات صناعية في السعودية" },
      { name: "description", content: "تسوّق أحدث المعدات الصناعية، الأدوات الكهربائية، المولدات، الضواغط، ومعدات البناء بأفضل الأسعار وشحن سريع لجميع مدن المملكة." },
      { property: "og:title", content: "أراك التجارية" },
      { property: "og:description", content: "شريكك الموثوق في معدات البناء والديكور والأدوات الصناعية الاحترافية." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div dir="rtl" className="min-h-screen bg-background font-sans">
      <Header />
      <ImmersiveHero />
      <QuickCategoriesStrip />
      <TrustBar />
      <CategoryBanners />
      <FeatureBar />
      <ProductSection title="مضافة حديثاً" products={PRODUCTS.slice(0, 8)} />
      <BrandsStrip />
      <ProductSection title="🔥 العروض" products={PRODUCTS.filter(p => p.badge === "عرض" || p.oldPrice)} accent />
      <ProductSection title="الأكثر مبيعاً" products={PRODUCTS.slice(2, 10)} />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-br from-[oklch(0.95_0.04_240)] to-[oklch(0.88_0.08_240)] overflow-hidden">
      <div className="container mx-auto px-4 py-8 md:py-12 grid md:grid-cols-2 gap-6 items-center min-h-[420px]">
        <div className="space-y-4 text-center md:text-right order-2 md:order-1">
          <span className="inline-block px-3 py-1 bg-gold/20 text-secondary text-xs font-bold rounded-full">عرض الأسبوع</span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground leading-tight">
            مواد البناء والديكور<br />
            <span className="text-primary">من المصدر إلى موقعك</span>
          </h1>
          <p className="text-muted-foreground text-lg">أسمنت، حديد تسليح، جبس بورد، دهانات، عزل صخري ومائي — جودة معتمدة وتوصيل لجميع مدن المملكة.</p>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <a
  href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent("السلام عليكم، أحتاج عرض سعر خلال 24 ساعة من أراك التجارية.")}`}
  className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background font-bold rounded-md hover:opacity-90 transition-opacity shadow-[var(--shadow-hover)]"
>
  احصل على عرض سعر خلال 24 ساعة
</a>
            <Link to="/category/$slug" params={{ slug: "building-materials" }} className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-md hover:bg-[var(--primary-dark)] transition-colors shadow-[var(--shadow-hover)]">
              تسوّق مواد البناء <ChevronLeft className="w-4 h-4" />
            </Link>
            <Link to="/category/$slug" params={{ slug: "paints-coatings" }} className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-gold-foreground font-bold rounded-md hover:opacity-90 transition-opacity">
              تصفح الدهانات
            </Link>
          </div>
        </div>
        <div className="order-1 md:order-2">
  <HeroImageSlider />
</div>
      </div>
    </section>
  );
}

function ImmersiveHero() {
  const slides = [
    {
      img: heroSlide1,
      eyebrow: "منصة التوريد المباشر",
      title: "أراك التجارية",
      desc: "حلول متكاملة لمشاريع البناء وقطاع الصناعة والتشغيل بجودة موثوقة وتسليم سريع.",
    },
    {
      img: heroSlide2,
      eyebrow: "من المصدر إلى موقعك",
      title: "توريد يعتمد عليه",
      desc: "مواد بناء، حديد، معدات صناعية، مولدات، ضواغط، دهانات، وسلامة مهنية في مكان واحد.",
    },
    {
      img: heroSlide3,
      eyebrow: "حلول المشاريع",
      title: "شريكك في كل مرحلة",
      desc: "من التخطيط والتوريد حتى التنفيذ والتشغيل، فريقنا يدعم احتياجات مشروعك.",
    },
    {
      img: heroSlide4,
      eyebrow: "منتجات احترافية",
      title: "أكثر من 20,000 منتج",
      desc: "خيارات واسعة للمقاولين والمصانع وفرق التشغيل والصيانة.",
    },
    {
      img: heroSlide5,
      eyebrow: "تغطية المملكة",
      title: "توريد سريع لكل المناطق",
      desc: "شبكة توريد وخدمة مبيعات جاهزة لتلبية طلبات المشاريع والمؤسسات.",
    },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[active];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#071f28]">
      {slides.map((slide, index) => (
        <img
          key={slide.img}
          src={slide.img}
          alt={slide.title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
            index === active ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />
      ))}

      {/* Dark overlay on LEFT side because images have negative space there */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071f28]/90 via-[#071f28]/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071f28]/70 via-transparent to-black/10" />

      {/* Content overlay */}
      <div className="absolute inset-0 flex items-center">
  <div className="w-full px-6 md:px-12">
    <div className="max-w-2xl text-white text-right md:text-left md:ml-8 lg:ml-20 md:mr-auto">
            <span className="inline-flex mb-5 px-4 py-2 rounded-full bg-gold text-gold-foreground text-sm font-extrabold shadow-lg">
              {current.eyebrow}
            </span>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-5">
              {current.title}
            </h1>

            <p className="text-lg md:text-2xl text-white/90 leading-relaxed mb-7 max-w-xl md:mr-auto">
              {current.desc}
            </p>

            <div className="grid grid-cols-3 gap-3 mb-7 max-w-xl md:mr-auto">
              <div className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-md p-3">
                <div className="text-2xl font-extrabold text-gold">20,000+</div>
                <div className="text-xs text-white/80">منتج صناعي</div>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-md p-3">
                <div className="text-2xl font-extrabold text-gold">120+</div>
                <div className="text-xs text-white/80">مورد معتمد</div>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-md p-3">
                <div className="text-2xl font-extrabold text-gold">5000+</div>
                <div className="text-xs text-white/80">عميل ومقاول</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-start max-w-xl">
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
                  "السلام عليكم، أحتاج عرض سعر خلال 24 ساعة من أراك التجارية."
                )}`}
                className="px-7 py-3.5 bg-gold text-gold-foreground font-bold rounded-xl hover:opacity-90 transition-opacity shadow-[var(--shadow-hover)]"
              >
                احصل على عرض سعر
              </a>

              <Link
                to="/category/$slug"
                params={{ slug: "building-materials" }}
                className="px-7 py-3.5 bg-white/10 text-white border border-white/25 font-bold rounded-xl hover:bg-white/20 transition-colors backdrop-blur-md"
              >
                تصفح المنتجات
              </Link>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setActive((active - 1 + slides.length) % slides.length)}
        className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors backdrop-blur-md"
        aria-label="الشريحة السابقة"
      >
        ‹
      </button>

      <button
        type="button"
        onClick={() => setActive((active + 1) % slides.length)}
        className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors backdrop-blur-md"
        aria-label="الشريحة التالية"
      >
        ›
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.img}
            type="button"
            onClick={() => setActive(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === active ? "w-10 bg-gold" : "w-2.5 bg-white/70 hover:bg-white"
            }`}
            aria-label={`عرض الشريحة ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/80 text-xs animate-bounce">
        مرّر للأسفل
      </div>
    </section>
  );
}

function TrustBar() {
  const stats = [
    { icon: Building2, value: "+5000", label: "عميل ومقاول" },
    { icon: Factory, value: "+120", label: "مورد معتمد" },
    { icon: PackageCheck, value: "+20,000", label: "منتج صناعي" },
    { icon: MapPinned, value: "كل المملكة", label: "تغطية وتوصيل" },
  ];

  return (
    <section className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-3 rounded-xl bg-background p-4 shadow-sm border border-border/70">
            <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-foreground leading-none">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


function QuickCategoriesStrip() {
  return (
    <section className="bg-background py-12 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <span className="text-sm font-extrabold text-gold">
              الأقسام الرئيسية
            </span>
            <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-foreground">
              تسوّق حسب احتياج مشروعك
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              فئات توريد احترافية لمشاريع البناء وقطاع الصناعة والتشغيل
            </p>
          </div>

          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-bold text-foreground hover:text-primary hover:shadow-md transition-all"
          >
            عرض كل الأقسام <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
          {QUICK_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group relative h-[140px] overflow-hidden rounded-2xl border border-white/20 bg-muted shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071f28]/90 via-[#071f28]/45 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <h3 className="text-lg font-extrabold text-white drop-shadow">
                  {c.name}
                </h3>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/75">
                    {c.desc}
                  </span>

                  <span className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-gold-foreground transition-all duration-300">
                    تصفح <ChevronLeft className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryBanners() {
  const banners = [
    { img: bannerConstruction, title: "مواد البناء والأسمنت", slug: "building-materials" },
    { img: bannerPowertools, title: "الدهانات والديكور", slug: "paints-coatings" },
    { img: bannerGenerators, title: "العزل وحديد البروفايل", slug: "insulation" },
  ];
  return (
    <section className="py-8">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-4">
        {banners.map((b) => (
          <Link
            key={b.slug}
            to="/category/$slug"
            params={{ slug: b.slug }}
            className="relative aspect-[16/9] rounded-xl overflow-hidden group shadow-[var(--shadow-card)]"
          >
            <img src={b.img} alt={b.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 right-0 left-0 p-5">
              <h3 className="text-white text-xl font-extrabold mb-2">{b.title}</h3>
              <span className="inline-flex items-center gap-1 text-white/90 text-sm font-bold">
                تسوّق الآن <ChevronLeft className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function FeatureBar() {
  const features = [
    { icon: Truck, title: "شحن سريع", desc: "لجميع مدن المملكة" },
    { icon: ShieldCheck, title: "ضمان معتمد", desc: "على جميع المنتجات" },
    { icon: Headset, title: "دعم فني", desc: "خدمة عملاء 24/7" },
    { icon: CreditCard, title: "دفع آمن", desc: "خيارات دفع متعددة" },
  ];
  return (
    <section className="py-6 bg-muted/50 border-y border-border">
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((f) => (
          <div key={f.title} className="flex items-center gap-3 p-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <f.icon className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-foreground">{f.title}</div>
              <div className="text-xs text-muted-foreground">{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductSection({ title, products, accent }: { title: string; products: typeof PRODUCTS; accent?: boolean }) {
  return (
    <section className={`py-10 ${accent ? "bg-accent/30" : ""}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground border-b-4 border-primary pb-1">{title}</h2>
          <Link to="/" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
            عرض الكل <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}

function BrandsStrip() {
  return (
    <section className="py-8 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-sm font-bold text-muted-foreground mb-4">وكلاء معتمدون لأشهر الماركات العالمية</h3>
        <div className="flex gap-6 overflow-x-auto items-center justify-start md:justify-center">
          {BRANDS.map((b) => (
            <div key={b} className="shrink-0 px-6 py-3 bg-muted rounded-md font-extrabold text-muted-foreground hover:text-primary transition-colors cursor-pointer">
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-12 relative overflow-hidden">
      <img src={heroWelding} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-black/60" />
      <div className="container mx-auto px-4 relative text-white text-center max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3">هل أنت مقاول أو صاحب ورشة؟</h2>
        <p className="text-white/80 mb-6">احصل على عروض أسعار مخصصة وخصومات الكميات الكبيرة. فريقنا جاهز لمساعدتك في اختيار المعدات المناسبة لمشروعك.</p>
        <a href={`https://wa.me/${COMPANY.whatsapp}`} className="inline-block px-8 py-3 bg-primary text-primary-foreground font-bold rounded-md hover:bg-[var(--primary-dark)] transition-colors">
          تواصل مع فريق المبيعات
        </a>
      </div>
    </section>
  );
}
