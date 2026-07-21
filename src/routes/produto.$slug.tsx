import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { findProduct, formatBRL, products } from "@/data/products";
import { useCart } from "@/lib/cart";
import type { PurchaseType } from "@/types";

export const Route = createFileRoute("/produto/$slug")({
  loader: ({ params }) => {
    const product = findProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Produto não encontrado | Feição" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const p = loaderData.product;
    const title = `${p.name} | Feição`;
    return {
      meta: [
        { title },
        { name: "description", content: p.shortDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: p.shortDescription },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/produto/${params.slug}` },
        { property: "og:image", content: p.images[0].src },
      ],
      links: [{ rel: "canonical", href: `/produto/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            description: p.description,
            image: p.images.map((i) => i.src),
            category: p.categoryLabel,
            brand: { "@type": "Brand", name: "Feição" },
            offers: {
              "@type": "Offer",
              price: p.priceRetail,
              priceCurrency: "BRL",
              availability: "https://schema.org/PreOrder",
            },
          }),
        },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1 className="font-display text-3xl font-black">Produto não encontrado</h1>
      <Link to="/produtos" className="mt-6 inline-block text-brand underline">
        Voltar para o catálogo
      </Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: import("@/types").Product };
  const [imgIdx, setImgIdx] = useState(0);
  const [purchaseType, setPurchaseType] = useState<PurchaseType>("varejo");
  const [size, setSize] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState<string | undefined>(product.variants?.[0]?.name);
  const [feedback, setFeedback] = useState<string | null>(null);
  const { add, open } = useCart();
  const navigate = useNavigate();

  const unitPrice = purchaseType === "atacado" ? product.priceWholesale : product.priceRetail;
  const total = unitPrice * qty;

  const activeImages = useMemo(() => {
    if (!product.variants || !color) return product.images;
    const variant = product.variants.find((v) => v.name === color);
    if (!variant) return product.images;
    return [variant.image, ...product.images.filter((i) => i.src !== variant.image.src)];
  }, [product.images, product.variants, color]);

  const current = activeImages[imgIdx] ?? activeImages[0];

  function handleAdd() {
    if (size == null) {
      setFeedback("Selecione uma numeração para continuar.");
      return;
    }
    add({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: current.src,
      size,
      color,
      purchaseType,
      quantity: qty,
      unitPrice,
    });
    setFeedback("Adicionado à sacola.");
    open();
  }

  function handleBuyAndCalculateShipping() {
    if (size == null) {
      setFeedback("Selecione uma numeração para continuar.");
      return;
    }
    add({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: current.src,
      size,
      color,
      purchaseType,
      quantity: qty,
      unitPrice,
    });
    setFeedback("Adicionado à sacola. Agora calcule o frete.");
    void navigate({ to: "/sacola" });
  }

  return (
    <div className="container-page py-8 md:py-12">
      <nav className="mb-6 text-xs uppercase tracking-widest text-muted-foreground">
        <Link to="/produtos" className="hover:text-ink">
          Produtos
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.categoryLabel}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full overflow-hidden bg-muted">
            <img src={current.src} alt={current.alt} className="h-full w-full object-cover" />
            {activeImages.length > 1 && (
              <>
                <button
                  aria-label="Foto anterior"
                  onClick={() =>
                    setImgIdx((i) => (i - 1 + activeImages.length) % activeImages.length)
                  }
                  className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 shadow"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  aria-label="Próxima foto"
                  onClick={() => setImgIdx((i) => (i + 1) % activeImages.length)}
                  className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 shadow"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 md:hidden">
                  {activeImages.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 w-6 rounded-full ${i === imgIdx ? "bg-ink" : "bg-ink/30"}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          {activeImages.length > 1 && (
            <div className="hidden grid-cols-4 gap-3 md:grid">
              {activeImages.map((img, i) => (
                <button
                  key={img.src + i}
                  onClick={() => setImgIdx(i)}
                  className={`aspect-square overflow-hidden bg-muted transition ${
                    i === imgIdx ? "ring-2 ring-brand" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
            {product.categoryLabel}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black leading-tight text-ink md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base text-muted-foreground">{product.shortDescription}</p>

          <div className="mt-6 flex items-baseline gap-4 border-y border-ink/10 py-4">
            <span className="font-display text-3xl font-black text-ink">
              {formatBRL(unitPrice)}
            </span>
            <span className="text-sm text-muted-foreground">
              {purchaseType === "atacado"
                ? "Preço no atacado"
                : `Atacado ${formatBRL(product.priceWholesale)}`}
            </span>
          </div>

          {/* Purchase type */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink">
              Tipo de compra
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(["varejo", "atacado"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setPurchaseType(t)}
                  className={`h-12 rounded-md border text-sm font-semibold uppercase tracking-widest transition-colors ${
                    purchaseType === t
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/20 text-ink hover:border-ink"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            {purchaseType === "atacado" && (
              <p className="mt-2 text-xs text-muted-foreground">
                Consulte pelo WhatsApp a quantidade mínima e as condições para atacado.
              </p>
            )}
          </div>

          {/* Color variants */}
          {product.variants && (
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink">Cor</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.name}
                    onClick={() => {
                      setColor(v.name);
                      setImgIdx(0);
                    }}
                    className={`h-11 rounded-md border px-4 text-sm font-medium transition-colors ${
                      color === v.name
                        ? "border-ink bg-ink text-cream"
                        : "border-ink/20 text-ink hover:border-ink"
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
              {product.colorNote && (
                <p className="mt-2 text-xs text-muted-foreground">{product.colorNote}</p>
              )}
            </div>
          )}

          {/* Sizes */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink">Numeração</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s);
                    setFeedback(null);
                  }}
                  className={`h-11 w-11 rounded-md border text-sm font-semibold transition-colors ${
                    size === s
                      ? "border-brand bg-brand text-brand-foreground"
                      : "border-ink/20 text-ink hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink">Quantidade</p>
            <div className="mt-3 inline-flex items-center rounded-md border border-ink/20">
              <button
                aria-label="Diminuir"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="inline-flex h-11 w-11 items-center justify-center"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-semibold">{qty}</span>
              <button
                aria-label="Aumentar"
                onClick={() => setQty((q) => q + 1)}
                className="inline-flex h-11 w-11 items-center justify-center"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm">
              <span className="text-muted-foreground">Total estimado: </span>
              <span className="font-display text-lg font-black text-ink">{formatBRL(total)}</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              A disponibilidade será confirmada no WhatsApp.
            </p>
          </div>

          {feedback && (
            <div
              role="status"
              className={`mt-4 rounded-md border px-4 py-3 text-sm ${
                feedback.startsWith("Selecione")
                  ? "border-destructive/30 bg-destructive/10 text-destructive"
                  : "border-brand/30 bg-brand/10 text-ink"
              }`}
            >
              {feedback}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-2">
            <button
              onClick={handleAdd}
              className="inline-flex h-12 items-center justify-center rounded-md bg-ink px-6 text-sm font-semibold uppercase tracking-widest text-cream transition-transform hover:scale-[1.01]"
            >
              Adicionar à sacola
            </button>
            <button
              type="button"
              onClick={handleBuyAndCalculateShipping}
              className="inline-flex h-12 items-center justify-center rounded-md bg-brand font-semibold text-brand-foreground transition hover:brightness-95"
            >
              Comprar e calcular frete
            </button>
          </div>

          {/* Description & features */}
          <div className="mt-10 space-y-6 border-t border-ink/10 pt-6">
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-widest text-ink">
                Descrição
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-widest text-ink">
                Características
              </h2>
              <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-24">
        <h2 className="mb-8 font-display text-2xl font-black text-ink md:text-3xl">
          Você também vai gostar
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
          {products
            .filter((p) => p.id !== product.id)
            .map((p) => (
              <Link
                key={p.id}
                to="/produto/$slug"
                params={{ slug: p.slug }}
                className="group block"
              >
                <div className="aspect-[4/5] overflow-hidden bg-muted">
                  <img
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {p.categoryLabel}
                </p>
                <h3 className="font-display font-bold text-ink group-hover:text-brand">{p.name}</h3>
                <p className="text-sm text-ink">{formatBRL(p.priceRetail)}</p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
