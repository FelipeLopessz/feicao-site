import { Check, LoaderCircle, MapPin, PackageCheck, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { formatBRL } from "@/data/products";
import {
  calculateShipping,
  cartShippingSignature,
  formatPostalCode,
  lookupPostalCode,
  onlyDigits,
  shippingDeadlineLabel,
} from "@/lib/shipping";
import type { CartItem, ShippingAddress, ShippingOption, ShippingSelection } from "@/types";

const emptyAddress: ShippingAddress = {
  postalCode: "",
  street: "",
  neighborhood: "",
  city: "",
  state: "",
  number: "",
  complement: "",
};

interface ShippingCalculatorProps {
  items: CartItem[];
  selection: ShippingSelection | null;
  onSelectionChange: (selection: ShippingSelection | null) => void;
}

export function ShippingCalculator({
  items,
  selection,
  onSelectionChange,
}: ShippingCalculatorProps) {
  const signature = useMemo(() => cartShippingSignature(items), [items]);
  const [address, setAddress] = useState<ShippingAddress>(selection?.address ?? emptyAddress);
  const [options, setOptions] = useState<ShippingOption[]>(
    selection?.cartSignature === signature ? [selection.option] : [],
  );
  const [quotedAt, setQuotedAt] = useState(selection?.quotedAt ?? "");
  const [loading, setLoading] = useState(false);
  const [postalLoading, setPostalLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addressNotice, setAddressNotice] = useState<string | null>(null);

  useEffect(() => {
    if (selection && selection.cartSignature !== signature) {
      onSelectionChange(null);
      setOptions([]);
      setQuotedAt("");
    }
  }, [selection, signature, onSelectionChange]);

  useEffect(() => {
    if (!selection) return;
    if (selection.cartSignature !== signature) return;
    if (JSON.stringify(selection.address) === JSON.stringify(address)) return;
    onSelectionChange({ ...selection, address });
  }, [address, selection, signature, onSelectionChange]);

  function patchAddress(patch: Partial<ShippingAddress>, invalidateQuote = false) {
    setAddress((current) => ({ ...current, ...patch }));
    if (invalidateQuote) {
      setOptions([]);
      setQuotedAt("");
      onSelectionChange(null);
    }
  }

  async function fillAddressFromPostalCode() {
    const clean = onlyDigits(address.postalCode);
    if (clean.length !== 8) {
      setError("Informe um CEP válido com 8 números.");
      return null;
    }

    setPostalLoading(true);
    try {
      const found = await lookupPostalCode(clean);
      setAddress((current) => ({ ...current, ...found }));
      setAddressNotice(null);
      setError(null);
      return found;
    } catch (lookupError) {
      const message = lookupError instanceof Error ? lookupError.message : "CEP não encontrado.";
      setAddressNotice(`${message} Complete o endereço manualmente.`);
      return null;
    } finally {
      setPostalLoading(false);
    }
  }

  async function handleCalculate() {
    const clean = onlyDigits(address.postalCode);
    if (clean.length !== 8) {
      setError("Informe um CEP válido com 8 números.");
      return;
    }

    setLoading(true);
    setError(null);
    setAddressNotice(null);
    onSelectionChange(null);

    try {
      if (!address.city || !address.state) await fillAddressFromPostalCode();
      const result = await calculateShipping(clean, items);
      setOptions(result.options);
      setQuotedAt(result.quotedAt);
    } catch (calculationError) {
      setOptions([]);
      setQuotedAt("");
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Não foi possível calcular o frete.",
      );
    } finally {
      setLoading(false);
    }
  }

  function selectOption(option: ShippingOption) {
    onSelectionChange({
      address,
      option,
      quotedAt: quotedAt || new Date().toISOString(),
      cartSignature: signature,
    });
  }

  const hasValidPostalCode = onlyDigits(address.postalCode).length === 8;

  return (
    <section className="rounded-xl border border-ink/10 bg-white p-5 shadow-sm md:p-7">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
          <Truck className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            Entrega
          </p>
          <h2 className="mt-1 font-display text-xl font-black text-ink">Calcule o frete</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Informe o destino, escolha uma opção de envio e depois finalize o pedido pelo WhatsApp.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-ink">
            CEP de destino
          </span>
          <div className="relative">
            <MapPin className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              inputMode="numeric"
              autoComplete="postal-code"
              value={address.postalCode}
              onChange={(event) => {
                patchAddress(
                  {
                    postalCode: formatPostalCode(event.target.value),
                    street: "",
                    neighborhood: "",
                    city: "",
                    state: "",
                  },
                  true,
                );
                setAddressNotice(null);
                setError(null);
              }}
              onBlur={() => {
                if (onlyDigits(address.postalCode).length === 8 && !address.city) {
                  void fillAddressFromPostalCode();
                }
              }}
              placeholder="00000-000"
              className="h-12 w-full rounded-md border border-ink/20 bg-cream pr-4 pl-10 text-base text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
            />
            {postalLoading && (
              <LoaderCircle className="absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 animate-spin text-brand" />
            )}
          </div>
        </label>
        <button
          type="button"
          onClick={() => void handleCalculate()}
          disabled={loading || items.length === 0}
          className="mt-auto inline-flex h-12 min-w-40 items-center justify-center gap-2 rounded-md bg-ink px-5 text-sm font-semibold uppercase tracking-widest text-cream transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <Truck className="h-4 w-4" />
          )}
          {loading ? "Calculando" : "Calcular frete"}
        </button>
      </div>

      {hasValidPostalCode && (
        <div className="mt-5 rounded-lg border border-ink/10 bg-cream/70 p-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
            <PackageCheck className="h-4 w-4 text-brand" />
            Complete o endereço de entrega
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="Rua"
              value={address.street}
              autoComplete="street-address"
              onChange={(value) => patchAddress({ street: value })}
              className="sm:col-span-2"
            />
            <Field
              label="Número"
              value={address.number}
              inputMode="numeric"
              autoComplete="address-line2"
              onChange={(value) => patchAddress({ number: value })}
              required
            />
            <Field
              label="Complemento"
              value={address.complement}
              autoComplete="address-line3"
              onChange={(value) => patchAddress({ complement: value })}
              placeholder="Opcional"
            />
            <Field
              label="Bairro"
              value={address.neighborhood}
              onChange={(value) => patchAddress({ neighborhood: value })}
            />
            <Field
              label="Cidade"
              value={address.city}
              autoComplete="address-level2"
              onChange={(value) => patchAddress({ city: value })}
            />
            <Field
              label="UF"
              value={address.state}
              autoComplete="address-level1"
              onChange={(value) => patchAddress({ state: value.toUpperCase().slice(0, 2) })}
              maxLength={2}
            />
          </div>
        </div>
      )}

      {addressNotice && (
        <div className="mt-4 rounded-md border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {addressNotice}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-md border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {options.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink">
              Escolha a forma de envio
            </h3>
            <span className="text-xs text-muted-foreground">Prazo após a postagem</span>
          </div>
          <div className="mt-3 grid gap-3">
            {options.map((option) => {
              const selected = selection?.option.id === option.id;
              return (
                <button
                  type="button"
                  key={option.id}
                  onClick={() => selectOption(option)}
                  className={`group flex min-h-20 w-full items-center gap-3 rounded-lg border p-4 text-left transition ${
                    selected
                      ? "border-brand bg-brand/5 ring-2 ring-brand/15"
                      : "border-ink/10 bg-white hover:border-brand/60"
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border ${
                      selected ? "border-brand/30 bg-white" : "border-ink/10 bg-cream"
                    }`}
                  >
                    {option.logo ? (
                      <img src={option.logo} alt="" className="h-full w-full object-contain p-1" />
                    ) : (
                      <Truck className="h-5 w-5 text-ink/60" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-ink">{option.name}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {option.company} · {shippingDeadlineLabel(option.deliveryTime)}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-lg font-black text-ink">
                      {formatBRL(option.price)}
                    </span>
                    <span
                      className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider ${
                        selected ? "text-brand" : "text-muted-foreground"
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" />}
                      {selected ? "Selecionado" : "Escolher"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
  required?: boolean;
  inputMode?: "text" | "numeric";
  autoComplete?: string;
  maxLength?: number;
}

function Field({ label, value, onChange, className = "", required, ...inputProps }: FieldProps) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-ink/70">
        {label} {required && <span className="text-brand">*</span>}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-md border border-ink/15 bg-white px-3 text-base text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
        {...inputProps}
      />
    </label>
  );
}
