import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products } from "@/data/products";

import kidsSide from "@/assets/kids-red-side.jpeg";
import chuteiraCourt from "@/assets/chuteira-yellow-court.jpeg";
import chuteiraWhite from "@/assets/chuteira-white.jpeg";
import casualFront from "@/assets/casual-front.jpeg";
import casualTop from "@/assets/casual-top.jpeg";
import chuteiraCourt2 from "@/assets/chuteira-white-court.jpeg";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div className="absolute inset-0">
          <img
            src={chuteiraCourt}
            alt="Chuteira de salão Feição em uso na quadra"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        </div>
        <div className="container-page relative flex min-h-[70vh] flex-col justify-end py-16 md:min-h-[80vh] md:py-24 lg:min-h-[85vh]">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-block rounded-full border border-cream/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-cream/90">
              Coleção Feição
            </span>
            <h1 className="mt-4 font-display text-4xl leading-[0.95] font-black text-cream md:text-6xl lg:text-7xl">
              Conforto para acompanhar todos os seus passos.
            </h1>
            <p className="mt-5 max-w-xl text-base text-cream/85 md:text-lg">
              Calçados infantis e adultos com opções para atacado e varejo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/produtos"
                className="group inline-flex h-12 items-center gap-2 rounded-md bg-brand px-6 text-sm font-semibold uppercase tracking-widest text-brand-foreground transition-transform hover:scale-[1.02]"
              >
                Ver coleção
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/atacado"
                className="inline-flex h-12 items-center rounded-md border border-cream/40 px-6 text-sm font-semibold uppercase tracking-widest text-cream hover:border-cream"
              >
                Comprar no atacado
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="container-page py-16 md:py-24">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              Categorias
            </p>
            <h2 className="mt-2 font-display text-3xl font-black text-ink md:text-5xl">
              Encontre o par certo.
            </h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          <CategoryCard
            title="Infantil"
            copy="Modelos confortáveis para os pequenos."
            to="/infantil"
            image={kidsSide}
            alt="Tênis infantil preto com solado vermelho"
          />
          <CategoryCard
            title="Chuteiras"
            copy="Desempenho e aderência para o salão."
            to="/chuteiras"
            image={chuteiraWhite}
            alt="Chuteira de salão Feição"
          />
          <CategoryCard
            title="Casual"
            copy="Leveza e conforto para o dia a dia."
            to="/casual"
            image={casualFront}
            alt="Tênis casual todo preto"
          />
        </div>
      </section>

      {/* PRODUTOS */}
      <section id="produtos" className="container-page pb-20">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">Catálogo</p>
          <h2 className="mt-2 font-display text-3xl font-black text-ink md:text-5xl">
            Conheça os modelos Feição
          </h2>
        </div>
        <ProductGrid products={products} />
      </section>

      {/* EDITORIAL */}
      <section className="bg-ink py-20 text-cream md:py-28">
        <div className="container-page">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              Feição em movimento
            </p>
            <h2 className="mt-3 font-display text-3xl font-black md:text-5xl">
              Feitos para acompanhar a sua rotina.
            </h2>
            <p className="mt-4 text-base text-cream/70 md:text-lg">
              Da infância ao dia a dia adulto, a Feição reúne conforto, praticidade e modelos para
              diferentes momentos.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <img
              src={chuteiraCourt2}
              alt="Chuteira Feição preta em uso na quadra"
              className="h-full w-full object-cover md:aspect-[4/5]"
            />
            <div className="grid gap-4 md:gap-6">
              <img
                src={chuteiraCourt}
                alt="Chuteira Feição branca com amarelo em uso na quadra"
                className="aspect-[4/3] w-full object-cover"
              />
              <img
                src={casualTop}
                alt="Tênis casual todo preto, vista superior"
                className="aspect-[4/3] w-full bg-cream object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ATACADO */}
      <section className="container-page py-20 md:py-28">
        <div className="relative overflow-hidden rounded-xl bg-brand p-8 text-brand-foreground md:p-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-foreground/80">
              Para lojistas
            </p>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight md:text-5xl">
              Feição no atacado.
            </h2>
            <p className="mt-4 text-base opacity-95 md:text-lg">
              Modelos com preços especiais para lojistas, revendedores e compras em quantidade.
            </p>
            <p className="mt-2 text-sm opacity-90">
              Entre em contato para consultar disponibilidade, quantidade mínima e condições do
              pedido.
            </p>
            <Link
              to="/atacado"
              className="mt-6 inline-flex h-12 items-center rounded-md bg-ink px-6 text-sm font-semibold uppercase tracking-widest text-cream"
            >
              Consultar atacado
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function CategoryCard({
  title,
  copy,
  to,
  image,
  alt,
}: {
  title: string;
  copy: string;
  to: string;
  image: string;
  alt: string;
}) {
  return (
    <Link
      to={to}
      className="group relative block aspect-[4/5] overflow-hidden bg-muted md:aspect-[3/4]"
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-cream md:p-8">
        <h3 className="font-display text-2xl font-black md:text-4xl">{title}</h3>
        <p className="mt-2 max-w-xs text-sm text-cream/85">{copy}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
          Ver {title.toLowerCase()} <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
