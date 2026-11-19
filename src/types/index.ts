export type Language = 'cs' | 'en' | 'ar';

export type WeightOption = '250g' | '500g' | '1kg';

export type ProductCategory = 'all' | 'pistachio' | 'nut_free' | 'vegan' | 'gift_boxes';

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface Product {
  id: string;
  slug: string;
  name: Record<Language, string>;
  shortDescription: Record<Language, string>;
  description: Record<Language, string>;
  category: ProductCategory;
  basePrice: number; // 250g base price in CZK
  prices: Record<WeightOption, number>;
  image: string;
  stockStatus: StockStatus;
  isFeatured?: boolean;
  dietary: string[];
  allergens: Record<Language, string[]>;
  ingredients: Record<Language, string>;
  storageTip: Record<Language, string>;
  pieceCountHint?: Record<WeightOption, string>;
}

export interface CartItem {
  id: string; // composite productId + weight
  productId: string;
  selectedWeight: WeightOption;
  quantity: number;
  unitPrice: number;
  name: Record<Language, string>;
  image: string;
  pieceHint?: string;
}

export type DeliveryMethodId = 'zasilkovna' | 'dpd' | 'pickup_prague' | 'pickup_brno';

export interface DeliveryOption {
  id: DeliveryMethodId;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  freeAboveThreshold?: boolean;
  transitTime: Record<Language, string>;
}

export type PaymentMethodId = 'card' | 'cod' | 'bank_qr';

export interface PaymentOption {
  id: PaymentMethodId;
  name: Record<Language, string>;
  description: Record<Language, string>;
  fee: number;
}

export type OrderStatus = 'new' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  zip: string;
  note?: string;
  pickupPointName?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  deliveryMethod: DeliveryMethodId;
  deliveryFee: number;
  paymentMethod: PaymentMethodId;
  paymentFee: number;
  total: number;
  status: OrderStatus;
}
