import type { CartItem, ShippingAddress, ShippingOption } from "@/types";

export interface ShippingQuoteResponse {
  destinationPostalCode: string;
  quotedAt: string;
  options: ShippingOption[];
}

export function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function formatPostalCode(value: string) {
  const digits = onlyDigits(value).slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

export function cartShippingSignature(items: CartItem[]) {
  return items
    .map((item) => `${item.productId}:${item.purchaseType}:${item.quantity}`)
    .sort()
    .join("|");
}

export async function lookupPostalCode(postalCode: string): Promise<Partial<ShippingAddress>> {
  const clean = onlyDigits(postalCode);
  if (clean.length !== 8) throw new Error("Informe um CEP válido.");

  const response = await fetch(`https://viacep.com.br/ws/${clean}/json/`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) throw new Error("Não foi possível consultar o CEP.");
  const data = (await response.json()) as {
    erro?: boolean;
    logradouro?: string;
    bairro?: string;
    localidade?: string;
    uf?: string;
  };

  if (data.erro) throw new Error("CEP não encontrado.");

  return {
    postalCode: formatPostalCode(clean),
    street: data.logradouro ?? "",
    neighborhood: data.bairro ?? "",
    city: data.localidade ?? "",
    state: data.uf ?? "",
  };
}

export async function calculateShipping(postalCode: string, items: CartItem[]) {
  const response = await fetch("/api/shipping", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      postalCode: onlyDigits(postalCode),
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        purchaseType: item.purchaseType,
      })),
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | (Partial<ShippingQuoteResponse> & { message?: string })
    | null;

  if (!response.ok) {
    throw new Error(data?.message || "Não foi possível calcular o frete.");
  }

  if (!data?.quotedAt || !Array.isArray(data.options)) {
    throw new Error("A resposta do cálculo de frete é inválida.");
  }

  return data as ShippingQuoteResponse;
}

export function shippingDeadlineLabel(days: number) {
  if (days <= 0) return "Prazo informado pela transportadora";
  return `${days} ${days === 1 ? "dia útil" : "dias úteis"}`;
}
