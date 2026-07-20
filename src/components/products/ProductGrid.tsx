import { useMemo, useState } from "react";
import type { Category, Product } from "@/types";
import { ProductCard } from "./ProductCard";

type Filter = "todos" | Category | "atacado";
type Sort = "destaque" | "menor" | "maior" | "nome";

const filters: { key: Filter; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "infantil", label: "Infantil" },
  { key: "adulto", label: "Adulto" },
  { key: "chuteiras", label: "Chuteiras" },
  { key: "casual", label: "Casual" },
  { key: "atacado", label: "Atacado" },
];

const sorts: { key: Sort; label: string }[] = [
  { key: "destaque", label: "Destaques" },
  { key: "menor", label: "Menor preço" },
  { key: "maior", label: "Maior preço" },
  { key: "nome", label: "Nome" },
];

export function ProductGrid({
  products,
  defaultFilter = "todos",
  showFilters = true,
}: {
  products: Product[];
  defaultFilter?: Filter;
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>(defaultFilter);
  const [sort, setSort] = useState<Sort>("destaque");

  const visible = useMemo(() => {
    let list = [...products];
    if (filter !== "todos") {
      if (filter === "atacado") {
        list = list.filter((p) => p.priceWholesale > 0);
      } else if (filter === "adulto") {
        list = list.filter((p) => p.category !== "infantil");
      } else {
        list = list.filter((p) => p.category === filter);
      }
    }
    switch (sort) {
      case "menor":
        list.sort((a, b) => a.priceRetail - b.priceRetail);
        break;
      case "maior":
        list.sort((a, b) => b.priceRetail - a.priceRetail);
        break;
      case "nome":
        list.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
        break;
    }
    return list;
  }, [filter, sort, products]);

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-col gap-4 border-y border-ink/10 py-4 md:flex-row md:items-center md:justify-between">
          <div className="-mx-4 flex overflow-x-auto px-4 md:mx-0 md:px-0">
            <div className="flex gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-colors ${
                    filter === f.key
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/20 text-ink/70 hover:border-ink hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label
              htmlFor="sort"
              className="text-xs uppercase tracking-widest text-muted-foreground"
            >
              Ordenar
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-md border border-ink/20 bg-cream px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            >
              {sorts.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
      {visible.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          Nenhum produto encontrado com esses filtros.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((p) => (
            <div key={p.id} className="animate-fade-up">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
