import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Phone, ShoppingBag, Truck } from "lucide-react";
import { storeConfig, whatsappLink } from "@/config/store";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato | Feição" },
      { name: "description", content: "Fale com a Feição pelo WhatsApp." },
      { property: "og:title", content: "Contato | Feição" },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: () => (
    <div className="container-page py-12 md:py-16">
      <PageHeader
        eyebrow="Contato"
        title="Fale com a Feição"
        subtitle="Precisa consultar modelos, numerações, atacado ou disponibilidade? Converse com a nossa equipe."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-ink p-6 text-cream shadow-lg md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            Atendimento
          </p>
          <h2 className="mt-2 font-display text-2xl font-black">WhatsApp da Feição</h2>
          <div className="mt-6 flex items-start gap-3">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm text-cream/65">Telefone / WhatsApp</p>
              <p className="text-lg font-semibold">{storeConfig.phoneDisplay}</p>
            </div>
          </div>
          <a
            href={whatsappLink("Olá, vim pelo site da Feição.")}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-md bg-whatsapp px-6 text-sm font-semibold uppercase tracking-widest text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Conversar no WhatsApp
          </a>
        </div>

        <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-sm md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            Entrega
          </p>
          <h2 className="mt-2 font-display text-2xl font-black text-ink">Somente envio</h2>
          <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
            <Truck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <p>
              Adicione os produtos à sacola, informe o CEP de destino e escolha uma opção de frete
              antes de finalizar o pedido.
            </p>
          </div>
          <Link
            to="/produtos"
            className="mt-7 inline-flex h-12 items-center gap-2 rounded-md border border-ink/20 px-6 text-sm font-semibold uppercase tracking-widest text-ink transition hover:border-ink"
          >
            <ShoppingBag className="h-4 w-4" />
            Ver produtos
          </Link>
        </div>
      </div>
    </div>
  ),
});
