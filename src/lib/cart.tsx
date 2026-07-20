import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "@/types";

const STORAGE_KEY = "feicao_cart_v1";

interface CartContextValue {
  items: CartItem[];
  add: (item: Omit<CartItem, "id">) => void;
  remove: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clear: () => void;
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  lastAddedAt: number | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [lastAddedAt, setLastAddedAt] = useState<number | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      // Mantém a sacola vazia quando o armazenamento local estiver indisponível.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // A navegação continua funcionando mesmo se o navegador bloquear o localStorage.
    }
  }, [items, hydrated]);

  const add = useCallback((item: Omit<CartItem, "id">) => {
    setItems((prev) => {
      const key = `${item.productId}-${item.size}-${item.purchaseType}-${item.color ?? ""}`;
      const existing = prev.find((p) => p.id === key);
      if (existing) {
        return prev.map((p) => (p.id === key ? { ...p, quantity: p.quantity + item.quantity } : p));
      }
      return [...prev, { ...item, id: key }];
    });
    setLastAddedAt(Date.now());
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, qty: number) => {
    setItems((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, quantity: Math.max(1, qty) } : p))
        .filter((p) => p.quantity > 0),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((n, i) => n + i.quantity, 0);
    const totalPrice = items.reduce((n, i) => n + i.unitPrice * i.quantity, 0);
    return {
      items,
      add,
      remove,
      updateQuantity,
      clear,
      totalItems,
      totalPrice,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((v) => !v),
      lastAddedAt,
    };
  }, [items, isOpen, add, remove, updateQuantity, clear, lastAddedAt]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}
