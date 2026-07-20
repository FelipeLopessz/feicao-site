import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/infantil")({
  head: () => ({
    meta: [
      { title: "Calçados Infantis | Feição" },
      {
        name: "description",
        content:
          "Tênis infantis Feição com conforto, tecido respirável e solado macio. Numerações 26 ao 33.",
      },
      { property: "og:title", content: "Calçados Infantis | Feição" },
      { property: "og:url", content: "/infantil" },
    ],
    links: [{ rel: "canonical", href: "/infantil" }],
  }),
  component: () => (
    <div className="container-page py-12 md:py-16">
      <PageHeader
        eyebrow="Categoria"
        title="Infantil"
        subtitle="Modelos confortáveis para os pequenos. Numerações 26 ao 33."
      />
      <ProductGrid products={products} defaultFilter="infantil" showFilters={false} />
    </div>
  ),
});
