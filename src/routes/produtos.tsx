import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";

export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Todos os produtos | Feição" },
      {
        name: "description",
        content: "Conheça todos os modelos Feição: infantil, adulto, chuteiras e casual.",
      },
      { property: "og:title", content: "Todos os produtos | Feição" },
      { property: "og:url", content: "/produtos" },
    ],
    links: [{ rel: "canonical", href: "/produtos" }],
  }),
  component: () => (
    <div className="container-page py-12 md:py-16">
      <PageHeader eyebrow="Catálogo" title="Todos os produtos" />
      <ProductGrid products={products} />
    </div>
  ),
});

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mb-10 md:mb-14">
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">{eyebrow}</p>
      )}
      <h1 className="mt-2 font-display text-4xl font-black text-ink md:text-6xl">{title}</h1>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">{subtitle}</p>
      )}
    </header>
  );
}
