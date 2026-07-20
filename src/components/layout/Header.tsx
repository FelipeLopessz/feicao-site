import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/brand/Logo";
import { useCart } from "@/lib/cart";
import { whatsappLink } from "@/config/store";
import { products } from "@/data/products";
import type { Product } from "@/types";

const navItems = [
  { label: "Novidades", to: "/produtos" as const },
  { label: "Infantil", to: "/infantil" as const },
  { label: "Adulto", to: "/adulto" as const },
  { label: "Chuteiras", to: "/chuteiras" as const },
  { label: "Casual", to: "/casual" as const },
  { label: "Atacado", to: "/atacado" as const },
  { label: "A Feição", to: "/a-feicao" as const },
  { label: "Contato", to: "/contato" as const },
];

function searchProducts(q: string): Product[] {
  const query = q.trim().toLowerCase();
  if (!query) return [];
  return products.filter((p) => {
    const hay = [
      p.name,
      p.category,
      p.categoryLabel,
      ...(p.features ?? []),
      ...(p.keywords ?? []),
      ...p.sizes.map(String),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });
}

export function Header() {
  const { totalItems, open } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const overlayOpen = mobileOpen || searchOpen;
    document.body.style.overflow = overlayOpen ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setSearchOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen, searchOpen]);

  const results = searchProducts(query);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="container-page">
          <div className="flex h-16 items-center gap-4 md:h-20">
            {/* mobile: hamburger */}
            <button
              aria-label="Abrir menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* desktop: left nav */}
            <nav className="hidden flex-1 items-center gap-6 lg:flex">
              {navItems.slice(0, 5).map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className="text-[13px] font-medium uppercase tracking-[0.15em] text-ink/80 transition-colors hover:text-brand"
                  activeProps={{ className: "text-brand" }}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            {/* center: logo */}
            <div className="flex flex-1 items-center justify-center lg:flex-none">
              <Link to="/" aria-label="Feição — Página inicial" className="block">
                <Logo className="h-10 md:h-12" />
              </Link>
            </div>

            {/* desktop: right nav */}
            <nav className="hidden flex-1 items-center justify-end gap-6 lg:flex">
              {navItems.slice(5).map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className="text-[13px] font-medium uppercase tracking-[0.15em] text-ink/80 transition-colors hover:text-brand"
                  activeProps={{ className: "text-brand" }}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            {/* icons */}
            <div className="flex items-center gap-1 md:gap-2">
              <button
                aria-label="Buscar produtos"
                onClick={() => setSearchOpen(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:text-brand"
              >
                <Search className="h-5 w-5" />
              </button>
              <a
                aria-label="Falar no WhatsApp"
                href={whatsappLink("Olá, vim pelo site da Feição.")}
                target="_blank"
                rel="noreferrer"
                className="hidden h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:text-brand md:inline-flex"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.15-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347zM12.004 2C6.478 2 2 6.478 2 12c0 1.762.462 3.484 1.34 4.996L2 22l5.152-1.35A9.96 9.96 0 0 0 12.004 22C17.53 22 22 17.522 22 12S17.53 2 12.004 2z" />
                </svg>
              </a>
              <button
                aria-label={`Sacola (${totalItems} itens)`}
                onClick={open}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:text-brand"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-brand-foreground">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Renderizado fora do header para não herdar transparência/backdrop-blur. */}
      {mobileOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
          >
            <button
              type="button"
              aria-label="Fechar menu"
              className="absolute inset-0 h-full w-full bg-black/55"
              onClick={() => setMobileOpen(false)}
            />

            <div
              className="absolute inset-y-0 left-0 flex h-[100dvh] w-[88%] max-w-sm flex-col overflow-y-auto border-r border-black/10 bg-[#fffdf8] p-6 opacity-100 shadow-2xl animate-in slide-in-from-left duration-300"
              style={{ backgroundColor: "#fffdf8" }}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-ink/10 pb-5">
                <Logo className="h-9" />
                <button
                  type="button"
                  aria-label="Fechar menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-black/5 text-ink transition-colors hover:bg-black/10"
                  onClick={() => setMobileOpen(false)}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="mt-4 flex flex-1 flex-col divide-y divide-ink/10">
                {navItems.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-14 items-center py-3 font-display text-xl font-bold text-ink transition-colors hover:text-brand"
                  >
                    {n.label}
                  </Link>
                ))}
              </nav>

              <a
                href={whatsappLink("Olá, vim pelo site da Feição.")}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-6 flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-whatsapp px-4 font-semibold text-white shadow-sm"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>,
          document.body,
        )}

      {/* Busca também fica em portal para ocupar a viewport inteira. */}
      {searchOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100]"
            role="dialog"
            aria-modal="true"
            aria-label="Buscar produtos"
          >
            <button
              type="button"
              aria-label="Fechar busca"
              className="absolute inset-0 h-full w-full bg-black/55"
              onClick={() => setSearchOpen(false)}
            />
            <div
              className="absolute inset-x-0 top-0 max-h-[85dvh] overflow-y-auto bg-[#fffdf8] opacity-100 shadow-2xl animate-in slide-in-from-top duration-300"
              style={{ backgroundColor: "#fffdf8" }}
            >
              <div className="container-page py-6">
                <div className="flex items-center gap-3 border-b border-ink/20 pb-3">
                  <Search className="h-5 w-5 text-ink/60" />
                  <input
                    autoFocus
                    type="search"
                    placeholder="Buscar por nome, categoria, cor, numeração..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink/40"
                  />
                  <button
                    type="button"
                    aria-label="Fechar busca"
                    onClick={() => setSearchOpen(false)}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-black/5"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-5 max-h-[60vh] overflow-y-auto">
                  {query && results.length === 0 && (
                    <p className="py-8 text-center text-sm text-muted-foreground">
                      Nenhum produto encontrado para "{query}".
                    </p>
                  )}
                  {results.length > 0 && (
                    <ul className="grid gap-2">
                      {results.map((p) => (
                        <li key={p.id}>
                          <Link
                            to="/produto/$slug"
                            params={{ slug: p.slug }}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-4 rounded-md p-2 transition-colors hover:bg-muted"
                          >
                            <img
                              src={p.images[0].src}
                              alt={p.images[0].alt}
                              className="h-16 w-16 rounded object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                                {p.categoryLabel}
                              </p>
                              <p className="truncate font-semibold text-ink">{p.name}</p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
