export type PurchaseType = "varejo" | "atacado";

export interface ShippingCatalogItem {
  id: string;
  name: string;
  widthCm: number;
  heightCm: number;
  lengthCm: number;
  weightKg: number;
  retailPrice: number;
  wholesalePrice: number;
}

/**
 * MEDIDAS PROVISÓRIAS DE EMBALAGEM.
 *
 * Antes de publicar o cálculo de frete em produção, pese e meça cada produto
 * já embalado para envio e substitua os valores abaixo. O Melhor Envio usa
 * centímetros, quilogramas e valor unitário em reais.
 */
export const shippingCatalog: Record<string, ShippingCatalogItem> = {
  p1: {
    id: "p1",
    name: "Tênis Infantil Preto com Solado Vermelho",
    widthCm: 20,
    heightCm: 12,
    lengthCm: 30,
    weightKg: 0.65,
    retailPrice: 45,
    wholesalePrice: 30,
  },
  p2: {
    id: "p2",
    name: "Chuteira de Salão Adulta Feição",
    widthCm: 22,
    heightCm: 14,
    lengthCm: 34,
    weightKg: 0.9,
    retailPrice: 60,
    wholesalePrice: 45,
  },
  p3: {
    id: "p3",
    name: "Tênis Casual Todo Preto",
    widthCm: 22,
    heightCm: 13,
    lengthCm: 34,
    weightKg: 0.75,
    retailPrice: 35,
    wholesalePrice: 25,
  },
};
