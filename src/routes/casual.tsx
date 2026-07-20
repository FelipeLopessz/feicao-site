import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/casual")({
  head: () => ({
    meta: [
      { title: "Tênis Casual | Feição" },
      {
        name: "description",
        content: "Tênis casuais Feição com tecido respirável, leves e fáceis de calçar.",
      },
      { property: "og:title", content: "Tênis Casual | Feição" },
      { property: "og:url", content: "/casual" },
    ],
    links: [{ rel: "canonical", href: "/casual" }],
  }),
  component: () => (
    <div className="container-page py-12 md:py-16">
      <PageHeader
        eyebrow="Categoria"
        title="Casual"
        subtitle="Leveza e conforto para o dia a dia."
      />
      <ProductGrid products={products} defaultFilter="casual" showFilters={false} />
    </div>
  ),
});
