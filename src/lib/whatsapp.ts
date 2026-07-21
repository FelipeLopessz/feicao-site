import type { CartItem, ShippingSelection } from "@/types";
import { formatBRL } from "@/data/products";
import { whatsappLink } from "@/config/store";
import { shippingDeadlineLabel } from "@/lib/shipping";

export function buildOrderMessage(items: CartItem[], shipping: ShippingSelection) {
  const itemsTotal = items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
  const grandTotal = itemsTotal + shipping.option.price;
  const { address, option } = shipping;
  const lines: string[] = [];

  lines.push("Olá, vim pelo site da Feição e gostaria de fazer um pedido.");
  lines.push("");
  lines.push("ITENS DO PEDIDO");

  items.forEach((item, index) => {
    const subtotal = item.unitPrice * item.quantity;
    lines.push("");
    lines.push(`${index + 1}. ${item.name}`);
    lines.push(`Numeração: ${item.size}`);
    if (item.color) lines.push(`Cor: ${item.color}`);
    lines.push(`Tipo de compra: ${item.purchaseType === "atacado" ? "Atacado" : "Varejo"}`);
    lines.push(`Quantidade: ${item.quantity}`);
    lines.push(`Valor unitário: ${formatBRL(item.unitPrice)}`);
    lines.push(`Subtotal: ${formatBRL(subtotal)}`);
  });

  lines.push("");
  lines.push("ENTREGA");
  lines.push(`CEP: ${address.postalCode}`);
  lines.push(`Endereço: ${address.street}, ${address.number}`);
  if (address.complement) lines.push(`Complemento: ${address.complement}`);
  if (address.neighborhood) lines.push(`Bairro: ${address.neighborhood}`);
  lines.push(`Cidade/UF: ${address.city}/${address.state}`);
  lines.push(`Frete escolhido: ${option.company} — ${option.name}`);
  lines.push(`Prazo estimado: ${shippingDeadlineLabel(option.deliveryTime)}`);
  lines.push(`Valor do frete: ${formatBRL(option.price)}`);

  lines.push("");
  lines.push(`PRODUTOS: ${formatBRL(itemsTotal)}`);
  lines.push(`FRETE: ${formatBRL(option.price)}`);
  lines.push(`TOTAL ESTIMADO: ${formatBRL(grandTotal)}`);
  lines.push("");
  lines.push("Gostaria de confirmar a disponibilidade dos produtos e concluir o pedido.");

  return lines.join("\n");
}

export function orderWhatsAppUrl(items: CartItem[], shipping: ShippingSelection) {
  return whatsappLink(buildOrderMessage(items, shipping));
}
