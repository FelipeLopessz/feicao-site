import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/adulto")({
  head: () => ({
    meta: [
      { title: "Calçados Adultos | Feição" },
      {
        name: "description",
        content: "Chuteiras de salão e tênis casual Feição para adultos. Numerações 34 ao 43.",
      },
      { property: "og:title", content: "Calçados Adultos | Feição" },
      { property: "og:url", content: "/adulto" },
    ],
    links: [{ rel: "canonical", href: "/adulto" }],
  }),
  component: () => (
    <div className="container-page py-12 md:py-16">
      <PageHeader
        eyebrow="Categoria"
        title="Adulto"
        subtitle="Chuteiras de salão e tênis casual. Numerações 34 ao 43."
      />
      <ProductGrid products={products} defaultFilter="adulto" showFilters={false} />
    </div>
  ),
});
