import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { ProductCard } from "@/components/site/ProductCard";
import { CATEGORIES, PRODUCTS } from "@/lib/araak-data";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/category/$slug")({
  head: ({ params }) => {
    const cat = findCategory(params.slug);
    const name = cat?.name ?? "القسم";
    return {
      meta: [
        { title: `${name} — أراك التجارية` },
        { name: "description", content: `تسوّق ${name} بأفضل الأسعار من أراك التجارية مع شحن لجميع مدن المملكة.` },
        { property: "og:title", content: `${name} — أراك التجارية` },
        { property: "og:url", content: `/category/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/category/${params.slug}` }],
    };
  },
  component: CategoryPage,
  notFoundComponent: () => {
    const params = Route.useParams();
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        القسم "{params.slug}" غير موجود
      </div>
    );
  },
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4" dir="rtl">
        <p>حدث خطأ: {error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="px-4 py-2 bg-primary text-white rounded">إعادة المحاولة</button>
      </div>
    );
  },
});

function findCategory(slug: string) {
  for (const c of CATEGORIES) {
    if (c.slug === slug) return c;
    const child = c.children?.find((s) => s.slug === slug);
    if (child) return { ...child, parent: c };
  }
  return null;
}

function CategoryPage() {
  const { slug } = Route.useParams();
  const cat = findCategory(slug);
  const products = PRODUCTS.filter(
    (p) => p.category === slug || cat?.children?.some((c) => c.slug === p.category),
  );
  const list = products.length > 0 ? products : PRODUCTS.slice(0, 8);

  return (
    <div dir="rtl" className="min-h-screen bg-background font-sans">
      <Header />

      <div className="bg-muted py-3 border-b border-border">
        <div className="container mx-auto px-4 text-sm flex items-center gap-2 text-muted-foreground">
          <Link to="/" className="hover:text-primary">الرئيسية</Link>
          <ChevronLeft className="w-3 h-3" />
          <span className="text-foreground font-medium">{cat?.name ?? slug}</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 grid lg:grid-cols-[280px_1fr] gap-6">
        <aside className="bg-card border border-border rounded-lg p-4 h-fit sticky top-32">
          <h3 className="font-bold mb-3 text-foreground">جميع الأقسام</h3>
          <ul className="space-y-1 text-sm max-h-[60vh] overflow-y-auto">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className={`block px-2 py-1.5 rounded hover:bg-muted hover:text-primary transition-colors ${slug === c.slug ? "bg-primary/10 text-primary font-bold" : "text-foreground"}`}
                >
                  {c.name}
                </Link>
                {c.children && slug === c.slug && (
                  <ul className="mr-3 mt-1 space-y-0.5 border-r-2 border-primary/30 pr-2">
                    {c.children.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to="/category/$slug"
                          params={{ slug: s.slug }}
                          className="block px-2 py-1 text-xs text-muted-foreground hover:text-primary"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </aside>

        <main>
          <div className="mb-6">
            <h1 className="text-3xl font-extrabold text-foreground">{cat?.name ?? slug}</h1>
            <p className="text-muted-foreground mt-1">عدد المنتجات: {list.length}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {list.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </main>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}