import { createFileRoute } from "@tanstack/react-router";
import { storeConfig, whatsappLink } from "@/config/store";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e Localização | Feição" },
      { name: "description", content: "Fale com a Feição e encontre nossa loja em Perdigão." },
      { property: "og:title", content: "Contato e Localização | Feição" },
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

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="space-y-6 rounded-lg border border-ink/10 bg-cream p-6 md:p-8">
          <h2 className="font-display text-xl font-bold uppercase tracking-widest">
            Encontre a Feição
          </h2>
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" />
            <div className="text-sm">
              <p className="font-semibold text-ink">{storeConfig.address.street}</p>
              <p className="text-muted-foreground">{storeConfig.address.neighborhood}</p>
              <p className="text-muted-foreground">{storeConfig.address.city}</p>
            </div>
          </div>
          <a
            href={storeConfig.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center rounded-md border border-ink/20 px-5 text-sm font-semibold uppercase tracking-widest text-ink hover:border-ink"
          >
            Ver no Google Maps
          </a>
          <p className="text-xs text-muted-foreground">
            Entre em contato antes de visitar para confirmar o atendimento.
          </p>
        </div>

        <div className="space-y-6 rounded-lg bg-ink p-6 text-cream md:p-8">
          <h2 className="font-display text-xl font-bold uppercase tracking-widest">Atendimento</h2>
          <div className="flex items-start gap-3">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-brand" />
            <div className="text-sm">
              <p className="text-cream/70">Telefone / WhatsApp</p>
              <p className="text-lg font-semibold">{storeConfig.phoneDisplay}</p>
            </div>
          </div>
          <a
            href={whatsappLink("Olá, vim pelo site da Feição.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-whatsapp px-6 text-sm font-semibold uppercase tracking-widest text-cream"
          >
            <MessageCircle className="h-4 w-4" />
            Conversar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  ),
});
