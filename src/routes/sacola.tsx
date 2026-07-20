import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatBRL } from "@/data/products";
import { orderWhatsAppUrl } from "@/lib/whatsapp";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/sacola")({
  head: () => ({
    meta: [
      { title: "Sacola | Feição" },
      { name: "description", content: "Revise seu pedido e finalize pelo WhatsApp." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, remove, updateQuantity, totalItems, totalPrice, clear } = useCart();

  return (
    <div className="container-page py-12 md:py-16">
      <PageHeader
        eyebrow="Pedido"
        title="Sua sacola"
        subtitle={
          totalItems > 0
            ? `${totalItems} ${totalItems === 1 ? "item" : "itens"} para revisar antes de finalizar pelo WhatsApp.`
            : "Ainda não há itens na sua sacola."
        }
      />

      {items.length === 0 ? (
        <Link
          to="/produtos"
          className="inline-flex h-12 items-center rounded-md bg-ink px-6 text-sm font-semibold uppercase tracking-widest text-cream"
        >
          Ver produtos
        </Link>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {items.map((item) => (
              <li key={item.id} className="flex flex-col gap-4 py-6 sm:flex-row">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-32 w-32 shrink-0 rounded-md object-cover"
                />
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        to="/produto/$slug"
                        params={{ slug: item.slug }}
                        className="font-display text-lg font-bold text-ink hover:text-brand"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Numeração {item.size} ·{" "}
                        {item.purchaseType === "atacado" ? "Atacado" : "Varejo"}
                        {item.color ? ` · ${item.color}` : ""}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Unitário: {formatBRL(item.unitPrice)}
                      </p>
                    </div>
                    <button
                      aria-label="Remover item"
                      onClick={() => remove(item.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="inline-flex items-center rounded-md border border-ink/20">
                      <button
                        aria-label="Diminuir"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="inline-flex h-11 w-11 items-center justify-center"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center font-semibold">{item.quantity}</span>
                      <button
                        aria-label="Aumentar"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="inline-flex h-11 w-11 items-center justify-center"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-display text-lg font-black text-ink">
                      {formatBRL(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-lg bg-ink p-6 text-cream lg:sticky lg:top-32">
            <h2 className="font-display text-lg font-bold uppercase tracking-widest">Resumo</h2>
            <div className="mt-4 space-y-2 border-b border-cream/10 pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-cream/70">Itens</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cream/70">Total estimado</span>
                <span className="font-display text-xl font-black">{formatBRL(totalPrice)}</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-cream/70">
              A disponibilidade dos produtos e as condições de retirada ou entrega serão confirmadas
              pelo WhatsApp.
            </p>
            <a
              href={orderWhatsAppUrl(items)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-whatsapp font-semibold text-cream"
            >
              Finalizar pelo WhatsApp
            </a>
            <button
              onClick={clear}
              className="mt-3 w-full text-center text-xs text-cream/60 underline hover:text-cream"
            >
              Esvaziar sacola
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
