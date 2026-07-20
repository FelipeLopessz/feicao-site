import type { CartItem } from "@/types";
import { formatBRL } from "@/data/products";
import { whatsappLink } from "@/config/store";

export function buildOrderMessage(items: CartItem[]) {
  const total = items.reduce((n, i) => n + i.unitPrice * i.quantity, 0);
  const lines: string[] = [];
  lines.push("Olá, vim pelo site da Feição e gostaria de fazer um pedido.");
  lines.push("");
  lines.push("ITENS DO PEDIDO");
  items.forEach((item, i) => {
    const subtotal = item.unitPrice * item.quantity;
    lines.push("");
    lines.push(`${i + 1}. ${item.name}`);
    lines.push(`Numeração: ${item.size}`);
    if (item.color) lines.push(`Cor: ${item.color}`);
    lines.push(`Tipo de compra: ${item.purchaseType === "atacado" ? "Atacado" : "Varejo"}`);
    lines.push(`Quantidade: ${item.quantity}`);
    lines.push(`Valor unitário: ${formatBRL(item.unitPrice)}`);
    lines.push(`Subtotal: ${formatBRL(subtotal)}`);
  });
  lines.push("");
  lines.push(`TOTAL ESTIMADO: ${formatBRL(total)}`);
  lines.push("");
  lines.push(
    "Gostaria de confirmar a disponibilidade, as condições do pedido e a forma de retirada ou entrega.",
  );
  return lines.join("\n");
}

export function orderWhatsAppUrl(items: CartItem[]) {
  return whatsappLink(buildOrderMessage(items));
}
