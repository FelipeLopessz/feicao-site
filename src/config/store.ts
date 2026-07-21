// Configurações públicas da loja Feição.
// O endereço de origem do frete não fica exposto no site; ele é configurado
// somente no servidor pela variável MELHOR_ENVIO_ORIGIN_POSTAL_CODE.
//
// ATENÇÃO: confirmar o número de WhatsApp completo (DDI + DDD + número, apenas dígitos)
// antes da publicação. O número abaixo foi montado a partir de "37 9127-0552"
// como (55) 37 9127-0552 -> 553791270552. Se estiver incorreto, atualizar aqui.
export const storeConfig = {
  name: "Feição",
  slogan: "Sempre pensando no conforto dos seus pés",
  phoneDisplay: "37 9127-0552",
  // TODO: CONFIRMAR NÚMERO COMPLETO ANTES DE PUBLICAR
  whatsappNumber: "553791270552",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${storeConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
