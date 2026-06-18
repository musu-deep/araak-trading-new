import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/araak-data";
import compressorImg from "@/assets/hero-compressor.jpg";

const placeholderImg = compressorImg;

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/category/$slug"
      params={{ slug: product.category }}
      className="group flex flex-col rounded-lg border border-border bg-card overflow-hidden transition-all hover:shadow-[var(--shadow-hover)] hover:-translate-y-0.5"
    >
      <div className="relative aspect-square bg-muted overflow-hidden">
        <img
          src={placeholderImg}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-2 right-2 px-2 py-1 text-xs font-bold rounded bg-primary text-primary-foreground">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <span className="text-xs text-muted-foreground">{product.brand}</span>
        <h3 className="text-sm font-medium line-clamp-2 text-foreground min-h-[2.5rem]">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-2 mt-auto pt-2">
          <span className="text-lg font-bold text-primary">{product.price.toLocaleString()} ر.س</span>
          {product.oldPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {product.oldPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}