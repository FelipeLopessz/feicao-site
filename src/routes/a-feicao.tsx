import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "./produtos";

export const Route = createFileRoute("/a-feicao")({
  head: () => ({
    meta: [
      { title: "A Feição | Nossa história" },
      {
        name: "description",
        content:
          "A Feição trabalha com calçados infantis e adultos, sempre pensando no conforto dos seus pés.",
      },
      { property: "og:title", content: "A Feição | Nossa história" },
      { property: "og:url", content: "/a-feicao" },
    ],
    links: [{ rel: "canonical", href: "/a-feicao" }],
  }),
  component: () => (
    <div className="container-page py-12 md:py-20">
      <PageHeader eyebrow="Sobre nós" title="A Feição" />
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <blockquote className="font-display text-3xl leading-tight font-black text-brand md:text-4xl">
          "Sempre pensando no conforto dos seus pés."
        </blockquote>
        <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            A Feição trabalha com calçados infantis e adultos para atacado e varejo, sempre buscando
            oferecer conforto, praticidade e preços acessíveis.
          </p>
          <p>
            Do infantil ao casual adulto, passando pelas chuteiras de salão, cada modelo é escolhido
            pensando em quem passa o dia inteiro em pé — e em quem também quer levar essa qualidade
            para a sua loja.
          </p>
        </div>
      </div>
    </div>
  ),
});
