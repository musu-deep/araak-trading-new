import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { COMPANY } from "@/lib/araak-data";
import { Mail, Phone, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — أراك التجارية" },
      { name: "description", content: "تواصل مع فريق أراك التجارية للاستفسارات وعروض الأسعار." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: () => (
    <div dir="rtl" className="min-h-screen bg-background font-sans">
      <Header />
      <section className="container mx-auto px-4 py-12 max-w-2xl">
        <h1 className="text-4xl font-extrabold text-foreground mb-6">تواصل معنا</h1>
        <p className="text-muted-foreground mb-8">فريقنا جاهز للرد على استفساراتك خلال ساعات العمل الرسمية.</p>

        <div className="space-y-3 mb-8">
          <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary transition-colors">
            <Phone className="w-6 h-6 text-primary" />
            <div><div className="font-bold">اتصل بنا</div><div className="text-sm text-muted-foreground">{COMPANY.phone}</div></div>
          </a>
          <a href={`https://wa.me/${COMPANY.whatsapp}`} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary transition-colors">
            <MessageCircle className="w-6 h-6 text-[var(--whatsapp)]" />
            <div><div className="font-bold">واتساب</div><div className="text-sm text-muted-foreground">+{COMPANY.whatsapp}</div></div>
          </a>
          <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary transition-colors">
            <Mail className="w-6 h-6 text-primary" />
            <div><div className="font-bold">البريد الإلكتروني</div><div className="text-sm text-muted-foreground">{COMPANY.email}</div></div>
          </a>
        </div>

        <form className="space-y-4 bg-card p-6 border border-border rounded-lg">
          <h2 className="text-xl font-bold">أرسل رسالة</h2>
          <input type="text" placeholder="الاسم" className="w-full px-4 py-2 border border-border rounded-md bg-background" />
          <input type="email" placeholder="البريد الإلكتروني" className="w-full px-4 py-2 border border-border rounded-md bg-background" />
          <input type="tel" placeholder="رقم الجوال" className="w-full px-4 py-2 border border-border rounded-md bg-background" />
          <textarea placeholder="رسالتك" rows={4} className="w-full px-4 py-2 border border-border rounded-md bg-background" />
          <button type="button" className="px-6 py-2 bg-primary text-primary-foreground font-bold rounded-md hover:bg-[var(--primary-dark)]">إرسال</button>
        </form>
      </section>
      <Footer />
      <WhatsAppButton />
    </div>
  ),
});