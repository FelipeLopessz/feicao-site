export type Category = "infantil" | "adulto" | "chuteiras" | "casual";
export type PurchaseType = "varejo" | "atacado";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface ColorVariant {
  name: string;
  image: ProductImage;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  features: string[];
  sizes: number[];
  priceRetail: number;
  priceWholesale: number;
  images: ProductImage[];
  colorNote?: string;
  variants?: ColorVariant[];
  badges?: string[];
  keywords?: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  size: number;
  color?: string;
  purchaseType: PurchaseType;
  quantity: number;
  unitPrice: number;
}
