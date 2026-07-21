import { shippingCatalog, type PurchaseType } from "./shipping-catalog";

export interface ShippingRequestItem {
  productId: string;
  quantity: number;
  purchaseType: PurchaseType;
}

export interface ShippingOption {
  id: string;
  name: string;
  company: string;
  price: number;
  deliveryTime: number;
  logo?: string;
}

interface ShippingBody {
  postalCode?: unknown;
  items?: unknown;
}

interface EnvLike {
  [key: string]: string | undefined;
}

function digits(value: unknown) {
  return String(value ?? "").replace(/\D/g, "");
}

function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

function parseItems(raw: unknown): ShippingRequestItem[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 30) return null;

  const parsed: ShippingRequestItem[] = [];
  for (const value of raw) {
    if (!value || typeof value !== "object") return null;
    const item = value as Record<string, unknown>;
    const productId = String(item.productId ?? "");
    const purchaseType = item.purchaseType;
    const quantity = Number(item.quantity);

    if (!shippingCatalog[productId]) return null;
    if (purchaseType !== "varejo" && purchaseType !== "atacado") return null;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) return null;

    parsed.push({ productId, purchaseType, quantity });
  }

  return parsed;
}

function normalizeBaseUrl(value?: string) {
  const fallback = "https://melhorenvio.com.br";
  const raw = (value?.trim() || fallback).replace(/\/+$/, "");

  // Evita duplicar o caminho quando o endpoint completo for colado por engano.
  return raw.replace(/\/api\/v2\/me\/shipment\/calculate\/?$/i, "").replace(/\/+$/, "");
}

function normalizeToken(value?: string) {
  return (value?.trim() || "").replace(/^Bearer\s+/i, "").trim();
}

function isValidUserAgent(value: string) {
  // O Melhor Envio pede nome da aplicação e e-mail técnico.
  return value.length >= 8 && /\([^()\s]+@[^()\s]+\.[^()\s]+\)/.test(value);
}

function normalizeServices(value?: string) {
  const raw = value?.trim();
  if (!raw) return undefined;

  const parts = raw
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 0 || parts.some((part) => !/^\d+$/.test(part))) return null;
  return [...new Set(parts)].join(",");
}

function extractValidationMessages(raw: unknown): string[] {
  if (!raw || typeof raw !== "object") return [];
  const record = raw as Record<string, unknown>;
  const errors = record.errors;
  if (!errors || typeof errors !== "object") return [];

  const messages: string[] = [];
  Object.entries(errors as Record<string, unknown>).forEach(([field, value]) => {
    const values = Array.isArray(value) ? value : [value];
    values.forEach((entry) => {
      if (typeof entry === "string" && entry.trim()) {
        messages.push(`${field}: ${entry.trim()}`);
      }
    });
  });

  return messages;
}

function mapOptions(raw: unknown): ShippingOption[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .flatMap((entry): ShippingOption[] => {
      if (!entry || typeof entry !== "object") return [];
      const quote = entry as Record<string, unknown>;
      if (quote.error) return [];

      const price = Number(quote.custom_price ?? quote.price);
      const deliveryTime = Number(quote.custom_delivery_time ?? quote.delivery_time);
      if (!Number.isFinite(price) || price <= 0) return [];
      if (!Number.isFinite(deliveryTime) || deliveryTime < 0) return [];

      const companyData =
        quote.company && typeof quote.company === "object"
          ? (quote.company as Record<string, unknown>)
          : {};
      const company = String(companyData.name ?? "Transportadora");
      const name = String(quote.name ?? `Serviço ${quote.id ?? ""}`).trim();
      const logo = companyData.picture ? String(companyData.picture) : undefined;

      return [
        {
          id: String(quote.id ?? `${company}-${name}`),
          name,
          company,
          price: Math.round(price * 100) / 100,
          deliveryTime: Math.round(deliveryTime),
          ...(logo ? { logo } : {}),
        },
      ];
    })
    .sort((a, b) => a.price - b.price);
}

export async function handleShippingRequest(request: Request, env: EnvLike = process.env) {
  if (request.method !== "POST") {
    return json({ message: "Método não permitido." }, 405);
  }

  let body: ShippingBody;
  try {
    body = (await request.json()) as ShippingBody;
  } catch {
    return json({ message: "Não foi possível ler os dados enviados." }, 400);
  }

  const destinationPostalCode = digits(body.postalCode);
  const items = parseItems(body.items);

  if (destinationPostalCode.length !== 8) {
    return json({ message: "Informe um CEP de destino válido." }, 422);
  }
  if (!items) {
    return json({ message: "Os itens da sacola são inválidos." }, 422);
  }

  const token = normalizeToken(env.MELHOR_ENVIO_TOKEN);
  const userAgent = env.MELHOR_ENVIO_USER_AGENT?.trim() || "";
  const originPostalCode = digits(env.MELHOR_ENVIO_ORIGIN_POSTAL_CODE);
  const baseUrl = normalizeBaseUrl(env.MELHOR_ENVIO_BASE_URL);
  const services = normalizeServices(env.MELHOR_ENVIO_SERVICES);

  if (!token) {
    return json(
      {
        message: "O token do Melhor Envio não foi configurado.",
        code: "SHIPPING_TOKEN_NOT_CONFIGURED",
      },
      503,
    );
  }

  if (!isValidUserAgent(userAgent)) {
    return json(
      {
        message:
          "Configure MELHOR_ENVIO_USER_AGENT no formato: Feicao Calcados (email@dominio.com.br).",
        code: "INVALID_MELHOR_ENVIO_USER_AGENT",
      },
      503,
    );
  }

  if (originPostalCode.length !== 8) {
    return json(
      {
        message: "O CEP de origem do frete não está configurado corretamente.",
        code: "INVALID_ORIGIN_POSTAL_CODE",
      },
      503,
    );
  }

  if (services === null) {
    return json(
      {
        message:
          "MELHOR_ENVIO_SERVICES deve ficar vazio ou conter somente IDs separados por vírgula, por exemplo: 1,2,3.",
        code: "INVALID_MELHOR_ENVIO_SERVICES",
      },
      503,
    );
  }

  let parsedBaseUrl: URL;
  try {
    parsedBaseUrl = new URL(baseUrl);
  } catch {
    return json(
      {
        message:
          "MELHOR_ENVIO_BASE_URL é inválida. Use https://melhorenvio.com.br ou https://sandbox.melhorenvio.com.br.",
        code: "INVALID_MELHOR_ENVIO_BASE_URL",
      },
      503,
    );
  }

  if (
    parsedBaseUrl.protocol !== "https:" ||
    !["melhorenvio.com.br", "sandbox.melhorenvio.com.br"].includes(parsedBaseUrl.hostname)
  ) {
    return json(
      {
        message:
          "MELHOR_ENVIO_BASE_URL deve ser https://melhorenvio.com.br ou https://sandbox.melhorenvio.com.br.",
        code: "INVALID_MELHOR_ENVIO_BASE_URL",
      },
      503,
    );
  }

  const products = items.map((item) => {
    const product = shippingCatalog[item.productId];
    const insuranceValue =
      item.purchaseType === "atacado" ? product.wholesalePrice : product.retailPrice;

    return {
      id: product.id,
      width: product.widthCm,
      height: product.heightCm,
      length: product.lengthCm,
      weight: product.weightKg,
      insurance_value: Math.round(insuranceValue * 100) / 100,
      quantity: item.quantity,
    };
  });

  const payload: Record<string, unknown> = {
    from: { postal_code: originPostalCode },
    to: { postal_code: destinationPostalCode },
    products,
    options: {
      receipt: false,
      own_hand: false,
    },
  };

  if (services) payload.services = services;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(`${baseUrl}/api/v2/me/shipment/calculate`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "User-Agent": userAgent,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const responseBody = await response.json().catch(() => null);

    if (!response.ok) {
      const validationMessages = extractValidationMessages(responseBody);
      const apiMessage =
        responseBody && typeof responseBody === "object" && "message" in responseBody
          ? String((responseBody as Record<string, unknown>).message)
          : "Não foi possível consultar as transportadoras.";

      // Log seguro: mostra a estrutura necessária para diagnóstico, sem token nem endereço completo.
      console.error("Melhor Envio shipping error", {
        status: response.status,
        baseUrl,
        originPostalCode,
        destinationPostalCode,
        products,
        services: services ?? "todos",
        response: responseBody,
      });

      if (response.status === 401 || response.status === 403) {
        return json(
          {
            message:
              "A credencial do Melhor Envio está inválida, vencida, sem a permissão shipping-calculate ou pertence a outro ambiente.",
            code: "MELHOR_ENVIO_AUTH_ERROR",
          },
          502,
        );
      }

      const detail = validationMessages.join(" | ");
      return json(
        {
          message: detail
            ? `O Melhor Envio recusou os dados: ${detail}`
            : apiMessage === "The given data was invalid."
              ? "O Melhor Envio recusou os dados, mas não informou qual campo. Confira o terminal do servidor e as configurações do frete."
              : apiMessage,
          code: "MELHOR_ENVIO_ERROR",
          details: validationMessages,
        },
        response.status === 422 ? 422 : 502,
      );
    }

    const options = mapOptions(responseBody);
    if (options.length === 0) {
      const serviceErrors = Array.isArray(responseBody)
        ? responseBody
            .flatMap((entry) => {
              if (!entry || typeof entry !== "object") return [];
              const error = (entry as Record<string, unknown>).error;
              return typeof error === "string" && error.trim() ? [error.trim()] : [];
            })
            .filter(Boolean)
        : [];

      return json(
        {
          message:
            serviceErrors.length > 0
              ? `Nenhuma opção disponível: ${serviceErrors.join(" | ")}`
              : "Nenhuma opção de envio foi encontrada para este CEP e para os itens selecionados.",
          options: [],
        },
        422,
      );
    }

    return json({
      destinationPostalCode,
      quotedAt: new Date().toISOString(),
      options,
    });
  } catch (error) {
    console.error("Shipping request failed", error);
    const timedOut = error instanceof Error && error.name === "AbortError";
    return json(
      {
        message: timedOut
          ? "A consulta de frete demorou demais. Tente novamente."
          : "Não foi possível calcular o frete agora. Tente novamente em instantes.",
        code: timedOut ? "SHIPPING_TIMEOUT" : "SHIPPING_UNAVAILABLE",
      },
      502,
    );
  } finally {
    clearTimeout(timeout);
  }
}
