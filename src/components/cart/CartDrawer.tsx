import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { formatBRL } from "@/data/products";
import { orderWhatsAppUrl } from "@/lib/whatsapp";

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
      <div className="absolute inset-0 bg-ink/50 animate-fade-in" onClick={close} />
      <aside
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl animate-fade-in"
        role="dialog"
        aria-label="Sacola de pedido"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-lg font-bold uppercase tracking-widest">
            Sua sacola <span className="text-brand">({totalItems})</span>
          </h2>
          <button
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
                    className="h-24 w-24 shrink-0 rounded-md object-cover"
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
                        aria-label="Remover"
                        onClick={() => remove(item.id)}
                        className="shrink-0 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-md border border-ink/20">
                        <button
                          aria-label="Diminuir quantidade"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="inline-flex h-9 w-9 items-center justify-center"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          aria-label="Aumentar quantidade"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="inline-flex h-9 w-9 items-center justify-center"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-ink">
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
          <div className="border-t border-ink/10 bg-cream px-5 py-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm uppercase tracking-widest text-muted-foreground">
                Total estimado
              </span>
              <span className="font-display text-2xl font-black text-ink">
                {formatBRL(totalPrice)}
              </span>
            </div>
            <p className="mb-4 text-xs text-muted-foreground">
              Disponibilidade e condições de pagamento serão confirmadas pelo WhatsApp.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={orderWhatsAppUrl(items)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-md bg-whatsapp font-semibold text-cream transition-transform hover:scale-[1.01]"
              >
                Finalizar pelo WhatsApp
              </a>
              <Link
                to="/sacola"
                onClick={close}
                className="inline-flex h-11 items-center justify-center rounded-md border border-ink/20 text-sm font-semibold text-ink hover:border-ink"
              >
                Ver sacola completa
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
