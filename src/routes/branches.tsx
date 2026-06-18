import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { BRANCHES } from "@/lib/araak-data";
import { MapPin, Phone } from "lucide-react";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "فروعنا — أراك التجارية" },
      { name: "description", content: "فروع أراك التجارية في الرياض، جدة، والدمام. زرنا في أقرب فرع." },
      { property: "og:url", content: "/branches" },
    ],
    links: [{ rel: "canonical", href: "/branches" }],
  }),
  component: () => (
    <div dir="rtl" className="min-h-screen bg-background font-sans">
      <Header />
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-extrabold text-foreground mb-8">فروعنا</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {BRANCHES.map((b) => (
            <div key={b.city} className="bg-card border border-border rounded-lg p-6 shadow-[var(--shadow-card)]">
              <h2 className="text-2xl font-bold text-primary mb-3">{b.city}</h2>
              <p className="flex items-start gap-2 text-muted-foreground mb-3">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-primary" /> {b.address}
              </p>
              <a href={`tel:${b.phone}`} className="flex items-center gap-2 text-foreground hover:text-primary font-bold">
                <Phone className="w-5 h-5 text-primary" /> {b.phone}
              </a>
            </div>
          ))}
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </div>
  ),
});