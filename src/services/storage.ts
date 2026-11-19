import { INITIAL_PRODUCTS } from '../data/seedProducts';
import { CartItem, Order, OrderStatus, Product } from '../types';

const PRODUCTS_STORAGE_KEY = 'alsham_products_v1';
const CART_STORAGE_KEY = 'alsham_cart_v1';
const ORDERS_STORAGE_KEY = 'alsham_orders_v1';
const ADMIN_PIN = '2026';

// Sample initial order so admin has demonstration data right away
const INITIAL_DEMO_ORDERS: Order[] = [
  {
    id: 'ord-1024',
    orderNumber: 'AL-2026-1024',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    customer: {
      fullName: 'Tomáš Procházka',
      email: 'tomas.prochazka@seznam.cz',
      phone: '+420 724 819 302',
      street: 'Vinohradská 112',
      city: 'Praha 3',
      zip: '130 00',
      note: 'Děkuji, prosím doručit odpoledne.',
    },
    items: [
      {
        id: 'prod-baklava-pistachio-500g',
        productId: 'prod-baklava-pistachio',
        selectedWeight: '500g',
        quantity: 1,
        unitPrice: 590,
        name: {
          cs: 'Tradiční Baklava s pistáciemi',
          en: 'Royal Pistachio Baklava Selection',
          ar: 'بقلاوة بالفستق الحلبي الفاخر',
        },
        image: 'baklava_pistachio',
      },
      {
        id: 'prod-barazek-sesame-250g',
        productId: 'prod-barazek-sesame',
        selectedWeight: '250g',
        quantity: 2,
        unitPrice: 240,
        name: {
          cs: 'Barazek – Sezamové sušenky s pistáciemi',
          en: 'Damascene Barazek Pistachio & Sesame Cookies',
          ar: 'برازق شامية فاخرة بالسمسم والفستق',
        },
        image: 'barazek_sesame',
      },
    ],
    subtotal: 1070,
    deliveryMethod: 'dpd',
    deliveryFee: 119,
    paymentMethod: 'card',
    paymentFee: 0,
    total: 1189,
    status: 'processing',
  },
  {
    id: 'ord-1023',
    orderNumber: 'AL-2026-1023',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    customer: {
      fullName: 'Lenka Dvořáková',
      email: 'lenka.dvorak@gmail.com',
      phone: '+420 608 552 119',
      street: 'Česká 14',
      city: 'Brno',
      zip: '602 00',
      pickupPointName: 'Zásilkovna Brno, Česká 14',
      note: 'Dárek pro rodiče',
    },
    items: [
      {
        id: 'prod-royal-gift-box-500g',
        productId: 'prod-royal-gift-box',
        selectedWeight: '500g',
        quantity: 2,
        unitPrice: 650,
        name: {
          cs: 'Dárková kazeta Royal Damascus (Velký výběr)',
          en: 'Royal Damascus Luxury Gift Box',
          ar: 'صندوق الهدايا الملكي المشكل الفاخر',
        },
        image: 'royal_box',
      },
    ],
    subtotal: 1300,
    deliveryMethod: 'zasilkovna',
    deliveryFee: 0, // Free above threshold
    paymentMethod: 'cod',
    paymentFee: 39,
    total: 1339,
    status: 'shipped',
  },
];

export const storageService = {
  // Products
  getProducts(): Product[] {
    try {
      const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // fallback
    }
    // initialize
    this.saveProducts(INITIAL_PRODUCTS);
    return INITIAL_PRODUCTS;
  },

  saveProducts(products: Product[]): void {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products to localStorage', e);
    }
  },

  resetProducts(): Product[] {
    this.saveProducts(INITIAL_PRODUCTS);
    return INITIAL_PRODUCTS;
  },

  // Cart
  getCart(): CartItem[] {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // fallback
    }
    return [];
  },

  saveCart(cart: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  },

  // Orders
  getOrders(): Order[] {
    try {
      const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // fallback
    }
    this.saveOrders(INITIAL_DEMO_ORDERS);
    return INITIAL_DEMO_ORDERS;
  },

  saveOrders(orders: Order[]): void {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  },

  addOrder(order: Order): void {
    const orders = this.getOrders();
    const updated = [order, ...orders];
    this.saveOrders(updated);
  },

  updateOrderStatus(orderId: string, status: OrderStatus): Order[] {
    const orders = this.getOrders();
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    this.saveOrders(updated);
    return updated;
  },

  // Admin PIN check
  verifyAdminPin(pin: string): boolean {
    return pin.trim() === ADMIN_PIN;
  },
};
