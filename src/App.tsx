import React, { useEffect, useState } from 'react';
import {
  CartItem,
  Language,
  Order,
  Product,
  ProductCategory,
  WeightOption,
} from './types';
import { useI18n } from './i18n/translations';
import { FREE_SHIPPING_THRESHOLD } from './data/seedProducts';
import { storageService } from './services/storage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { AdminModal } from './components/AdminModal';
import { StorySection } from './components/StorySection';
import { Footer } from './components/Footer';
import { Search, Sparkles, Filter, X } from 'lucide-react';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('cs');
  const t = useI18n(currentLang);

  // Synchronize document dir attribute for RTL support
  useEffect(() => {
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // Data states
  const [products, setProducts] = useState<Product[]>(() => storageService.getProducts());
  const [cartItems, setCartItems] = useState<CartItem[]>(() => storageService.getCart());

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Sync cart to LocalStorage whenever it updates
  useEffect(() => {
    storageService.saveCart(cartItems);
  }, [cartItems]);

  // Cart calculations
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );
  const freeShippingQualifies = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  // Cart Actions
  const handleAddToCart = (product: Product, weight: WeightOption, quantity: number) => {
    const compositeId = `${product.id}-${weight}`;
    const unitPrice = product.prices[weight] || product.basePrice;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === compositeId);
      if (existing) {
        return prev.map((item) =>
          item.id === compositeId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        const newItem: CartItem = {
          id: compositeId,
          productId: product.id,
          selectedWeight: weight,
          quantity,
          unitPrice,
          name: product.name,
          image: product.image,
          pieceHint: product.pieceCountHint ? product.pieceCountHint[weight] : undefined,
        };
        return [...prev, newItem];
      }
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleOrderCompleted = (order: Order) => {
    setLastOrder(order);
    setCartItems([]);
    storageService.saveCart([]);
    setIsCheckoutOpen(false);
    setIsOrderSuccessOpen(true);
  };

  // Filter products by category and search
  const filteredProducts = products.filter((p) => {
    // Category filter
    if (selectedCategory !== 'all' && p.category !== selectedCategory) {
      return false;
    }

    // Search query filter (matches Czech, English, or Arabic)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName =
        p.name.cs.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.name.ar.toLowerCase().includes(q);
      const matchDesc =
        p.shortDescription.cs.toLowerCase().includes(q) ||
        p.shortDescription.en.toLowerCase().includes(q);
      return matchName || matchDesc;
    }

    return true;
  });

  const categoriesList: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: t.allCategories },
    { id: 'pistachio', label: t.catPistachio },
    { id: 'nut_free', label: t.catNutFree },
    { id: 'vegan', label: t.catVegan },
    { id: 'gift_boxes', label: t.catGiftBoxes },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfbf7] text-stone-900 selection:bg-emerald-800 selection:text-white">
      {/* Top Navigation */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        freeShippingProgress={{
          qualifies: freeShippingQualifies,
          remaining: remainingForFreeShipping,
          threshold: FREE_SHIPPING_THRESHOLD,
        }}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero currentLang={currentLang} />

        {/* Catalog Section */}
        <section id="catalog" className="py-14 sm:py-18 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold text-[#064e3b] uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>Řemeslný katalog</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-stone-900 mt-1">
                {t.navCatalog}
              </h2>
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 text-xs rounded-xl border border-stone-200 bg-white placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#064e3b] shadow-xs"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Category Filter Segmented Controls */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none mb-8">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#064e3b] text-white shadow-xs'
                    : 'bg-white text-stone-600 hover:text-stone-950 border border-stone-200 hover:border-stone-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Product Grid (3 columns desktop, 2 tablet, 1 mobile) */}
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-stone-200 space-y-3">
              <p className="text-sm font-semibold text-stone-900">
                Nenalezeny žádné sladkosti odpovídající hledání.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-bold text-[#064e3b] bg-emerald-50 rounded-lg hover:bg-emerald-100"
              >
                Zobrazit celou nabídku
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  currentLang={currentLang}
                  onAddToCart={handleAddToCart}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Damascene Heritage & Ingredients Story Section */}
        <StorySection currentLang={currentLang} />
      </main>

      {/* Footer */}
      <Footer
        currentLang={currentLang}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        currentLang={currentLang}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Detailed Product Quick View Modal */}
      <ProductModal
        product={quickViewProduct}
        currentLang={currentLang}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Czech Localized Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currentLang={currentLang}
        onOrderCompleted={handleOrderCompleted}
      />

      {/* Order Confirmation Receipt Modal */}
      <OrderSuccessModal
        order={lastOrder}
        currentLang={currentLang}
        onClose={() => setIsOrderSuccessOpen(false)}
      />

      {/* Password-Protected Store Admin Dashboard */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        currentLang={currentLang}
        products={products}
        onProductsUpdated={(updated) => setProducts(updated)}
      />
    </div>
  );
}
