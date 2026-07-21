import type { Product } from "@/types";

import kidsFeatures from "@/assets/kids-red-features.jpeg";
import kidsAngle from "@/assets/kids-red-angle.jpeg";
import kidsPair from "@/assets/kids-red-pair.jpeg";
import kidsSide from "@/assets/kids-red-side.jpeg";
import chuteiraPink from "@/assets/chuteira-pink.jpeg";
import chuteiraWhite from "@/assets/chuteira-white.jpeg";
import chuteiraYellowCourt from "@/assets/chuteira-yellow-court.jpeg";
import chuteiraWhiteCourt from "@/assets/chuteira-white-court.jpeg";
import casualFront from "@/assets/casual-front.jpeg";
import casualTop from "@/assets/casual-top.jpeg";
import casualAngle from "@/assets/casual-angle.jpeg";
import casualSide from "@/assets/casual-side.jpeg";
import casualRearDetail from "@/assets/casual-rear-detail.jpeg";

export const products: Product[] = [
  {
    id: "p1",
    slug: "tenis-infantil-preto-vermelho",
    name: "Tênis Infantil Preto com Solado Vermelho",
    category: "infantil",
    categoryLabel: "Infantil",
    shortDescription: "Tênis infantil leve e confortável, com tecido respirável e solado macio.",
    description:
      "O Tênis Infantil Preto com Solado Vermelho possui estrutura sem cadarço, tecido respirável, material confortável e solado macio e leve. Um modelo prático para acompanhar a rotina das crianças.",
    features: [
      "Material confortável",
      "Tecido respirável",
      "Solado macio e leve",
      "Fácil de calçar",
      "Modelo infantil",
    ],
    sizes: [26, 27, 28, 29, 30, 31, 32, 33],
    priceRetail: 45,
    priceWholesale: 30,
    images: [
      { src: kidsSide, alt: "Tênis infantil preto com solado vermelho, vista lateral" },
      { src: kidsAngle, alt: "Tênis infantil preto com solado vermelho, vista em ângulo" },
      { src: kidsPair, alt: "Par do tênis infantil preto mostrando a sola vermelha" },
      {
        src: kidsFeatures,
        alt: "Detalhes do tênis infantil: material confortável, respirável e solado macio e leve",
      },
    ],
    badges: ["Infantil"],
    keywords: ["preto", "vermelho", "infantil", "confortável", "respirável"],
  },
  {
    id: "p2",
    slug: "chuteira-salao-adulta-feicao",
    name: "Chuteira de Salão Adulta Feição",
    category: "chuteiras",
    categoryLabel: "Chuteiras",
    shortDescription:
      "Chuteira adulta para futebol de salão, com visual esportivo e solado de boa aderência.",
    description:
      "A Chuteira de Salão Adulta Feição foi desenvolvida para partidas em quadras e salões. Possui solado baixo, acabamento esportivo e estrutura adequada para movimentos rápidos.",
    features: [
      "Modelo adulto",
      "Indicada para salão",
      "Solado baixo",
      "Boa aderência",
      "Acabamento esportivo",
    ],
    sizes: [38, 39, 40, 41, 42, 43],
    priceRetail: 60,
    priceWholesale: 45,
    images: [
      { src: chuteiraWhite, alt: "Chuteira de salão Feição preta com detalhes brancos" },
      { src: chuteiraPink, alt: "Chuteira de salão Feição preta com detalhes rosa" },
      {
        src: chuteiraWhiteCourt,
        alt: "Chuteira de salão Feição preta com branco em uso na quadra",
      },
      {
        src: chuteiraYellowCourt,
        alt: "Chuteira de salão Feição branca com amarelo em uso na quadra",
      },
    ],
    variants: [
      { name: "Preto com branco", image: { src: chuteiraWhite, alt: "Chuteira preto com branco" } },
      { name: "Preto com rosa", image: { src: chuteiraPink, alt: "Chuteira preto com rosa" } },
      {
        name: "Branco com amarelo",
        image: { src: chuteiraYellowCourt, alt: "Chuteira branco com amarelo" },
      },
    ],
    colorNote: "Consulte a disponibilidade de cores pelo WhatsApp.",
    badges: ["Adulto"],
    keywords: [
      "chuteira",
      "salão",
      "futsal",
      "adulto",
      "esportivo",
      "preto",
      "rosa",
      "branco",
      "amarelo",
    ],
  },
  {
    id: "p3",
    slug: "tenis-casual-todo-preto",
    name: "Tênis Casual Todo Preto",
    category: "casual",
    categoryLabel: "Casual",
    shortDescription: "Tênis leve, confortável e fácil de calçar para o uso diário.",
    description:
      "O Tênis Casual Todo Preto possui tecido respirável, visual discreto e estrutura sem cadarço. É uma opção leve e confortável para trabalho, caminhadas leves e rotina diária.",
    features: [
      "Totalmente preto",
      "Sem cadarço",
      "Fácil de calçar",
      "Tecido respirável",
      "Solado leve",
      "Indicado para uso diário",
    ],
    sizes: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43],
    priceRetail: 35,
    priceWholesale: 25,
    images: [
      { src: casualAngle, alt: "Tênis casual todo preto, vista em ângulo" },
      { src: casualSide, alt: "Tênis casual todo preto, vista lateral" },
      { src: casualFront, alt: "Tênis casual todo preto, vista frontal" },
      { src: casualTop, alt: "Tênis casual todo preto, vista superior" },
      { src: casualRearDetail, alt: "Detalhe traseiro do tênis casual todo preto" },
    ],
    badges: ["Adulto"],
    keywords: ["preto", "casual", "adulto", "sem cadarço", "respirável", "leve"],
  },
];

export function findProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}
