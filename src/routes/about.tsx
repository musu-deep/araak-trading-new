import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { COMPANY } from "@/lib/araak-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "عن أراك التجارية" },
      { name: "description", content: "تعرّف على شركة أراك التجارية، رائدة في توريد المعدات الصناعية والأدوات الاحترافية في المملكة العربية السعودية." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: () => (
    <div dir="rtl" className="min-h-screen bg-background font-sans">
      <Header />
      <section className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-4xl font-extrabold text-foreground mb-4">عن {COMPANY.name}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          نحن في {COMPANY.name} نسعى لأن نكون شريكك الأول في توفير المعدات الصناعية والأدوات الاحترافية بأعلى معايير الجودة العالمية.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          نقدم لعملائنا من المقاولين، الورش، والمصانع تشكيلة واسعة من المنتجات من أشهر الماركات العالمية، مدعومة بخدمة ما بعد البيع وضمان معتمد.
        </p>
        <h2 className="text-2xl font-bold mt-8 mb-3 text-foreground">رؤيتنا</h2>
        <p className="text-muted-foreground leading-relaxed">
          أن نكون الخيار الأول في المملكة لكل من يبحث عن معدات صناعية موثوقة بأسعار تنافسية وخدمة احترافية.
        </p>
      </section>
      <Footer />
      <WhatsAppButton />
    </div>
  ),
});