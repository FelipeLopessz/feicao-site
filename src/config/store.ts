// Configurações centrais da loja Feição.
// ATENÇÃO: confirmar o número de WhatsApp completo (DDI + DDD + número, apenas dígitos)
// antes da publicação. O número abaixo foi montado a partir de "37 9127-0552"
// como (55) 37 9127-0552 -> 553791270552. Se estiver incorreto, atualizar aqui.
export const storeConfig = {
  name: "Feição",
  slogan: "Sempre pensando no conforto dos seus pés",
  phoneDisplay: "37 9127-0552",
  // TODO: CONFIRMAR NÚMERO COMPLETO ANTES DE PUBLICAR
  whatsappNumber: "553791270552",
  address: {
    street: "Rua Senador José Guimarães dos Santos, 449",
    neighborhood: "Bela Vista",
    city: "Perdigão",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua Senador José Guimarães dos Santos, 449, Bela Vista, Perdigão"),
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${storeConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
