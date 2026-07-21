import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, Truck, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatBRL } from "@/data/products";

export function CartDrawer() {
  const { items, isOpen, close, remove, updateQuantity, totalItems, totalPrice } = useCart();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Fechar sacola"
        className="absolute inset-0 h-full w-full bg-ink/55 animate-fade-in"
        onClick={close}
      />
      <aside
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl animate-fade-in"
        role="dialog"
        aria-modal="true"
        aria-label="Sacola de pedido"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-lg font-bold uppercase tracking-widest">
            Sua sacola <span className="text-brand">({totalItems})</span>
          </h2>
          <button
            type="button"
            aria-label="Fechar sacola"
            onClick={close}
            className="inline-flex h-11 w-11 items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <p className="text-sm text-muted-foreground">Sua sacola está vazia.</p>
              <Link
                to="/produtos"
                onClick={close}
                className="inline-flex h-11 items-center justify-center rounded-md bg-ink px-5 text-sm font-semibold uppercase tracking-widest text-cream"
              >
                Ver produtos
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-ink/10">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 shrink-0 rounded-md bg-white object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to="/produto/$slug"
                          params={{ slug: item.slug }}
                          onClick={close}
                          className="line-clamp-2 text-sm font-semibold text-ink hover:text-brand"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Nº {item.size} · {item.purchaseType === "atacado" ? "Atacado" : "Varejo"}
                          {item.color ? ` · ${item.color}` : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label="Remover item"
                        onClick={() => remove(item.id)}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <div className="inline-flex items-center rounded-md border border-ink/15">
                        <button
                          type="button"
                          aria-label="Diminuir"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="inline-flex h-9 w-9 items-center justify-center"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Aumentar"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="inline-flex h-9 w-9 items-center justify-center"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-ink">
                        {formatBRL(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-ink/10 bg-white px-5 py-5">
            <div className="flex items-end justify-between gap-4">
              <span className="text-sm text-muted-foreground">Produtos</span>
              <span className="font-display text-xl font-black text-ink">
                {formatBRL(totalPrice)}
              </span>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-md bg-brand/8 px-3 py-2.5 text-xs leading-relaxed text-ink/70">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />O frete será calculado na
              próxima etapa. É necessário escolher uma opção antes de finalizar.
            </div>
            <Link
              to="/sacola"
              onClick={close}
              className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-md bg-ink text-sm font-semibold uppercase tracking-widest text-cream transition hover:bg-brand"
            >
              Revisar e calcular frete
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
