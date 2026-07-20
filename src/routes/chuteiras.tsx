import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/chuteiras")({
  head: () => ({
    meta: [
      { title: "Chuteiras de Salão | Feição" },
      {
        name: "description",
        content: "Chuteiras Feição para futebol de salão com solado baixo e boa aderência.",
      },
      { property: "og:title", content: "Chuteiras de Salão | Feição" },
      { property: "og:url", content: "/chuteiras" },
    ],
    links: [{ rel: "canonical", href: "/chuteiras" }],
  }),
  component: () => (
    <div className="container-page py-12 md:py-16">
      <PageHeader
        eyebrow="Categoria"
        title="Chuteiras"
        subtitle="Desempenho e aderência para o salão."
      />
      <ProductGrid products={products} defaultFilter="chuteiras" showFilters={false} />
    </div>
  ),
});
