import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Product } from "@/types";
import { formatBRL } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const [hover, setHover] = useState(false);
  const primary = product.images[0];
  const secondary = product.images[1] ?? product.images[0];
  const showSecondary = hover && product.images.length > 1;

  return (
    <Link
      to="/produto/$slug"
      params={{ slug: product.slug }}
      className="group block"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
        <img
          src={primary.src}
          alt={primary.alt}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            showSecondary ? "opacity-0" : "opacity-100"
          }`}
        />
        <img
          src={secondary.src}
          alt={secondary.alt}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            showSecondary ? "opacity-100" : "opacity-0"
          }`}
        />
        {product.badges && product.badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.badges.map((b) => (
              <span
                key={b}
                className="rounded-sm bg-ink/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-cream"
              >
                {b}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="mt-4 space-y-1.5">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {product.categoryLabel}
        </p>
        <h3 className="font-display text-base font-bold text-ink transition-colors group-hover:text-brand md:text-lg">
          {product.name}
        </h3>
        <div className="flex items-baseline gap-3">
          <span className="text-base font-semibold text-ink">{formatBRL(product.priceRetail)}</span>
          <span className="text-xs text-muted-foreground">
            atacado {formatBRL(product.priceWholesale)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Numerações {product.sizes[0]} a {product.sizes[product.sizes.length - 1]}
        </p>
      </div>
    </Link>
  );
}
