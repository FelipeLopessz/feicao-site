import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, LockKeyhole, Minus, Plus, Trash2, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ShippingCalculator } from "@/components/shipping/ShippingCalculator";
import { useCart } from "@/lib/cart";
import { formatBRL } from "@/data/products";
import { orderWhatsAppUrl } from "@/lib/whatsapp";
import { cartShippingSignature, onlyDigits, shippingDeadlineLabel } from "@/lib/shipping";
import type { ShippingSelection } from "@/types";
import { PageHeader } from "./produtos";

const SHIPPING_STORAGE_KEY = "feicao_shipping_v1";
const SHIPPING_QUOTE_MAX_AGE_MS = 30 * 60 * 1000;

export const Route = createFileRoute("/sacola")({
  head: () => ({
    meta: [
      { title: "Sacola e frete | Feição" },
      {
        name: "description",
        content: "Revise os produtos, calcule o frete e finalize o pedido pelo WhatsApp.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, remove, updateQuantity, totalItems, totalPrice, clear } = useCart();
  const signature = useMemo(() => cartShippingSignature(items), [items]);
  const [shipping, setShipping] = useState<ShippingSelection | null>(null);
  const [storageReadyFor, setStorageReadyFor] = useState("");

  useEffect(() => {
    if (!signature) return;
    try {
      const raw = localStorage.getItem(SHIPPING_STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as ShippingSelection;
        const quotedAt = new Date(saved.quotedAt).getTime();
        const quoteIsFresh =
          Number.isFinite(quotedAt) && Date.now() - quotedAt <= SHIPPING_QUOTE_MAX_AGE_MS;
        setShipping(saved.cartSignature === signature && quoteIsFresh ? saved : null);
      }
    } catch {
      setShipping(null);
    } finally {
      setStorageReadyFor(signature);
    }
  }, [signature]);

  useEffect(() => {
    if (!signature || storageReadyFor !== signature) return;
    try {
      if (shipping) localStorage.setItem(SHIPPING_STORAGE_KEY, JSON.stringify(shipping));
      else localStorage.removeItem(SHIPPING_STORAGE_KEY);
    } catch {
      // O checkout continua funcionando mesmo se o localStorage estiver bloqueado.
    }
  }, [shipping, signature, storageReadyFor]);

  useEffect(() => {
    if (shipping && shipping.cartSignature !== signature) setShipping(null);
  }, [shipping, signature]);

  const addressComplete = Boolean(
    shipping &&
    onlyDigits(shipping.address.postalCode).length === 8 &&
    shipping.address.street.trim() &&
    shipping.address.number.trim() &&
    shipping.address.city.trim() &&
    shipping.address.state.trim().length === 2,
  );
  const canFinish = items.length > 0 && shipping != null && addressComplete;
  const grandTotal = totalPrice + (shipping?.option.price ?? 0);

  function clearEverything() {
    clear();
    setShipping(null);
    try {
      localStorage.removeItem(SHIPPING_STORAGE_KEY);
    } catch {
      // Sem ação adicional.
    }
  }

  return (
    <div className="container-page py-10 md:py-16">
      <PageHeader
        eyebrow="Pedido"
        title="Sua sacola"
        subtitle={
          totalItems > 0
            ? `${totalItems} ${totalItems === 1 ? "item" : "itens"}. Calcule o frete antes de finalizar pelo WhatsApp.`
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
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          <div className="space-y-7">
            <section className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4 md:px-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                    Etapa 1
                  </p>
                  <h2 className="mt-1 font-display text-lg font-black text-ink">
                    Revise os produtos
                  </h2>
                </div>
                <span className="text-sm text-muted-foreground">
                  {totalItems} {totalItems === 1 ? "item" : "itens"}
                </span>
              </div>

              <ul className="divide-y divide-ink/10 px-5 md:px-6">
                {items.map((item) => (
                  <li key={item.id} className="flex flex-col gap-4 py-6 sm:flex-row">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-32 w-32 shrink-0 rounded-lg bg-cream object-cover"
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
                          type="button"
                          aria-label="Remover item"
                          onClick={() => remove(item.id)}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-4 pt-4">
                        <div className="inline-flex items-center rounded-md border border-ink/20">
                          <button
                            type="button"
                            aria-label="Diminuir"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="inline-flex h-11 w-11 items-center justify-center"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-10 text-center font-semibold">{item.quantity}</span>
                          <button
                            type="button"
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
            </section>

            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                Etapa 2
              </p>
              <ShippingCalculator
                items={items}
                selection={shipping}
                onSelectionChange={setShipping}
              />
            </div>
          </div>

          <aside className="h-fit overflow-hidden rounded-xl bg-ink text-cream shadow-xl lg:sticky lg:top-28">
            <div className="border-b border-cream/10 p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                Etapa 3
              </p>
              <h2 className="mt-1 font-display text-xl font-black uppercase tracking-wider">
                Resumo do pedido
              </h2>
            </div>

            <div className="space-y-3 p-6 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-cream/65">Produtos</span>
                <span>{formatBRL(totalPrice)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-cream/65">Frete</span>
                <span>{shipping ? formatBRL(shipping.option.price) : "A calcular"}</span>
              </div>

              {shipping && (
                <div className="rounded-lg border border-brand/30 bg-brand/10 p-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <div>
                      <p className="font-semibold text-cream">
                        {shipping.option.company} — {shipping.option.name}
                      </p>
                      <p className="mt-1 text-xs text-cream/65">
                        {shippingDeadlineLabel(shipping.option.deliveryTime)} após a postagem
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-end justify-between gap-4 border-t border-cream/10 pt-4">
                <span className="text-cream/65">Total estimado</span>
                <span className="font-display text-2xl font-black">{formatBRL(grandTotal)}</span>
              </div>
            </div>

            <div className="border-t border-cream/10 p-6">
              <div className="mb-4 flex items-start gap-2 text-xs leading-relaxed text-cream/65">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <p>
                  Trabalhamos somente com envio. A opção escolhida e o endereço serão enviados junto
                  com o pedido para confirmação.
                </p>
              </div>

              {canFinish && shipping ? (
                <a
                  href={orderWhatsAppUrl(items, shipping)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-13 w-full items-center justify-center rounded-md bg-whatsapp px-4 font-semibold text-white transition hover:brightness-105"
                >
                  Finalizar pelo WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex h-13 w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-cream/10 px-4 font-semibold text-cream/45"
                >
                  <LockKeyhole className="h-4 w-4" />
                  Calcule e escolha o frete
                </button>
              )}

              {!addressComplete && shipping && (
                <p className="mt-3 text-center text-xs text-amber-200">
                  Complete rua, número, cidade e UF para finalizar.
                </p>
              )}

              <button
                type="button"
                onClick={clearEverything}
                className="mt-4 w-full text-center text-xs text-cream/55 underline transition hover:text-cream"
              >
                Esvaziar sacola
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
