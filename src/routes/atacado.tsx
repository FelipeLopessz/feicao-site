import { createFileRoute, Link } from "@tanstack/react-router";
import { whatsappLink } from "@/config/store";
import { PageHeader } from "./produtos";
import chuteiraCourt from "@/assets/chuteira-white-court.jpeg";

export const Route = createFileRoute("/atacado")({
  head: () => ({
    meta: [
      { title: "Atacado | Feição Calçados" },
      {
        name: "description",
        content: "Preços especiais para lojistas e revendedores. Consulte a Feição pelo WhatsApp.",
      },
      { property: "og:title", content: "Atacado | Feição Calçados" },
      { property: "og:url", content: "/atacado" },
      { property: "og:image", content: chuteiraCourt },
    ],
    links: [{ rel: "canonical", href: "/atacado" }],
  }),
  component: () => (
    <>
      <div className="container-page py-12 md:py-16">
        <PageHeader
          eyebrow="Para lojistas"
          title="Feição no atacado"
          subtitle="Modelos com preços especiais para lojistas, revendedores e compras em quantidade."
        />
        <p className="max-w-2xl text-base text-muted-foreground">
          Entre em contato para consultar disponibilidade, quantidade mínima e condições do pedido.
          O envio é realizado com frete calculado na sacola.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={whatsappLink("Olá, tenho interesse em comprar no atacado com a Feição.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center rounded-md bg-whatsapp px-6 text-sm font-semibold uppercase tracking-widest text-cream"
          >
            Consultar atacado
          </a>
          <Link
            to="/produtos"
            className="inline-flex h-12 items-center rounded-md border border-ink/20 px-6 text-sm font-semibold uppercase tracking-widest text-ink hover:border-ink"
          >
            Ver catálogo
          </Link>
        </div>
      </div>

      <section className="relative mt-8 h-[60vh] overflow-hidden bg-ink">
        <img
          src={chuteiraCourt}
          alt="Chuteira Feição em uso"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="container-page absolute inset-x-0 bottom-0 pb-12 text-cream">
          <p className="max-w-xl font-display text-2xl font-black md:text-4xl">
            Feito para quem revende conforto.
          </p>
        </div>
      </section>
    </>
  ),
});
