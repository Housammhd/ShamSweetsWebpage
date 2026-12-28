import React, { useState } from 'react';
import { Language, Order, OrderStatus, Product, StockStatus, WeightOption } from '../types';
import { useI18n } from '../i18n/translations';
import { storageService } from '../services/storage';
import {
  X,
  Lock,
  Plus,
  Trash2,
  Edit2,
  RefreshCw,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Package,
  CheckCircle,
  Clock,
  Eye,
  LogOut,
  AlertTriangle,
} from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  products: Product[];
  onProductsUpdated: (products: Product[]) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  products,
  onProductsUpdated,
}) => {
  const t = useI18n(currentLang);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products'>('overview');
  const [orders, setOrders] = useState<Order[]>(() => storageService.getOrders());

  // Product Add / Edit modal state
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (storageService.verifyAdminPin(pinInput)) {
      setIsAuthenticated(true);
      setPinError(false);
      setOrders(storageService.getOrders());
    } else {
      setPinError(true);
    }
  };

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    const updated = storageService.updateOrderStatus(orderId, newStatus);
    setOrders(updated);
  };

  const handleDeleteProduct = (productId: string) => {
    if (window.confirm(t.adminDeleteConfirm)) {
      const updated = products.filter((p) => p.id !== productId);
      storageService.saveProducts(updated);
      onProductsUpdated(updated);
    }
  };

  const handleToggleStock = (product: Product) => {
    const nextStatus: StockStatus =
      product.stockStatus === 'in_stock'
        ? 'low_stock'
        : product.stockStatus === 'low_stock'
        ? 'out_of_stock'
        : 'in_stock';

    const updated = products.map((p) =>
      p.id === product.id ? { ...p, stockStatus: nextStatus } : p
    );
    storageService.saveProducts(updated);
    onProductsUpdated(updated);
  };

  const handleResetCatalog = () => {
    if (window.confirm(t.adminResetConfirm)) {
      const fresh = storageService.resetProducts();
      onProductsUpdated(fresh);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name?.cs || !editingProduct?.basePrice) return;

    let updatedList: Product[];

    if (editingProduct.id) {
      // Editing existing
      updatedList = products.map((p) =>
        p.id === editingProduct.id
          ? ({
              ...p,
              ...editingProduct,
              prices: {
                '250g': Number(editingProduct.basePrice),
                '500g': Math.round(Number(editingProduct.basePrice) * 1.85),
                '1kg': Math.round(Number(editingProduct.basePrice) * 3.4),
              },
            } as Product)
          : p
      );
    } else {
      // Adding new
      const newProd: Product = {
        id: `prod-${Date.now().toString().slice(-6)}`,
        slug: editingProduct.name.cs.toLowerCase().replace(/\s+/g, '-'),
        name: {
          cs: editingProduct.name?.cs || 'Nové cukroví',
          en: editingProduct.name?.en || editingProduct.name?.cs || 'New Sweet',
          ar: editingProduct.name?.ar || editingProduct.name?.cs || 'حلويات جديدة',
        },
        shortDescription: {
          cs: editingProduct.shortDescription?.cs || 'Čerstvě pečené orientální cukroví.',
          en: editingProduct.shortDescription?.en || 'Freshly baked oriental pastry.',
          ar: editingProduct.shortDescription?.ar || 'حلويات شرقية طازجة.',
        },
        description: {
          cs: editingProduct.description?.cs || 'Lahodné řemeslné cukroví pečené s láskou v ČR.',
          en: editingProduct.description?.en || 'Artisanal sweet baked with love in CZ.',
          ar: editingProduct.description?.ar || 'حلويات شامية فاخرة.',
        },
        category: editingProduct.category || 'pistachio',
        basePrice: Number(editingProduct.basePrice),
        prices: {
          '250g': Number(editingProduct.basePrice),
          '500g': Math.round(Number(editingProduct.basePrice) * 1.85),
          '1kg': Math.round(Number(editingProduct.basePrice) * 3.4),
        },
        image: editingProduct.image || 'baklava_pistachio',
        stockStatus: editingProduct.stockStatus || 'in_stock',
        dietary: ['Halal', 'Vegetarian'],
        allergens: {
          cs: ['Lepek', 'Skořápkové plody'],
          en: ['Gluten', 'Tree nuts'],
          ar: ['غلوتين', 'مكسرات'],
        },
        ingredients: {
          cs: 'Mouka, pistácie, máslo, sirup.',
          en: 'Flour, pistachios, butter, syrup.',
          ar: 'دقيق، فستق، سمن، قطر.',
        },
        storageTip: {
          cs: 'Skladujte v suchu při pokojové teplotě.',
          en: 'Store at room temperature.',
          ar: 'يحفظ في درجة حرارة الغرفة.',
        },
      };
      updatedList = [newProd, ...products];
    }

    storageService.saveProducts(updatedList);
    onProductsUpdated(updatedList);
    setIsEditingProduct(false);
    setEditingProduct(null);
  };

  // Stats calculation
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const inStockCount = products.filter((p) => p.stockStatus === 'in_stock').length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-[#064e3b] text-white">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-800/80 text-amber-300">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-display">{t.adminLoginTitle}</h2>
              <div className="text-xs text-emerald-200">
                Al-Sham Sweets · Správa objednávek a nabídky
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={() => setIsAuthenticated(false)}
                className="px-3 py-1.5 text-xs text-emerald-100 hover:text-white hover:bg-emerald-800 rounded-lg transition-colors flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.adminLogout}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-emerald-200 hover:text-white rounded-lg hover:bg-emerald-800 transition-colors"
              aria-label="Close admin"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Not Authenticated: PIN Entry Screen */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#064e3b] flex items-center justify-center ring-8 ring-emerald-50/50">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold font-display text-stone-900">
                Přístup do správy obchodu
              </h3>
              <p className="text-xs text-stone-500 max-w-xs">
                Chráněno heslem pro majitele cukrárny. Výchozí přístupový PIN je{' '}
                <strong className="text-[#064e3b] font-mono">2026</strong>.
              </p>
            </div>

            <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4">
              <div>
                <input
                  type="password"
                  autoFocus
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(false);
                  }}
                  placeholder={t.adminPinPlaceholder}
                  className={`w-full px-4 py-3 text-center text-lg font-mono tracking-widest rounded-xl border bg-stone-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#064e3b] ${
                    pinError ? 'border-rose-500' : 'border-stone-200'
                  }`}
                />
                {pinError && (
                  <p className="text-xs text-rose-600 mt-1 font-medium">{t.adminIncorrectPin}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#064e3b] hover:bg-[#043629] text-white font-semibold text-sm rounded-xl shadow-xs transition-colors"
              >
                {t.adminLoginButton}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Tabs Bar */}
            <div className="flex items-center justify-between px-6 pt-3 border-b border-stone-200 bg-stone-50">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
                    activeTab === 'overview'
                      ? 'border-[#064e3b] text-[#064e3b]'
                      : 'border-transparent text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.adminOverview}
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
                    activeTab === 'orders'
                      ? 'border-[#064e3b] text-[#064e3b]'
                      : 'border-transparent text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <span>{t.adminOrders}</span>
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#064e3b] text-[10px] flex items-center justify-center font-mono">
                    {orders.length}
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
                    activeTab === 'products'
                      ? 'border-[#064e3b] text-[#064e3b]'
                      : 'border-transparent text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.adminProducts} ({products.length})
                </button>
              </div>

              {activeTab === 'products' && (
                <div className="flex items-center gap-2 pb-2">
                  <button
                    onClick={handleResetCatalog}
                    className="px-2.5 py-1 text-xs text-stone-600 hover:text-stone-900 bg-white border border-stone-200 rounded-md transition-colors flex items-center gap-1 shadow-xs"
                    title={t.adminResetSeed}
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span className="hidden sm:inline">{t.adminResetSeed}</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditingProduct({
                        category: 'pistachio',
                        basePrice: 280,
                        stockStatus: 'in_stock',
                      });
                      setIsEditingProduct(true);
                    }}
                    className="px-3 py-1 text-xs font-semibold text-white bg-[#064e3b] hover:bg-[#043629] rounded-md transition-colors flex items-center gap-1 shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.adminAddProduct}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Tab Contents */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* KPI Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <div className="text-xs text-stone-500 font-medium">
                        {t.adminTotalRevenue}
                      </div>
                      <div className="text-2xl font-bold font-mono text-[#064e3b] mt-1">
                        {totalRevenue} {t.currencyCz}
                      </div>
                      <div className="text-[11px] text-stone-400 font-mono mt-0.5">
                        cca {(totalRevenue * 0.04).toFixed(0)} EUR
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <div className="text-xs text-stone-500 font-medium">{t.adminTotalOrders}</div>
                      <div className="text-2xl font-bold font-mono text-stone-900 mt-1">
                        {totalOrdersCount}
                      </div>
                      <div className="text-[11px] text-emerald-600 mt-0.5">Vše doručeno / v procesu</div>
                    </div>

                    <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <div className="text-xs text-stone-500 font-medium">{t.adminAvgOrder}</div>
                      <div className="text-2xl font-bold font-mono text-stone-900 mt-1">
                        {avgOrderValue} {t.currencyCz}
                      </div>
                      <div className="text-[11px] text-stone-400 mt-0.5">Průměrný nákupní košík</div>
                    </div>

                    <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                      <div className="text-xs text-stone-500 font-medium">
                        {t.adminActiveProducts}
                      </div>
                      <div className="text-2xl font-bold font-mono text-stone-900 mt-1">
                        {inStockCount} / {products.length}
                      </div>
                      <div className="text-[11px] text-emerald-600 mt-0.5">Skladem k odeslání</div>
                    </div>
                  </div>

                  {/* Recent Orders Sneak Peek */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-stone-900 flex items-center justify-between">
                      <span>Poslední objednávky</span>
                      <button
                        onClick={() => setActiveTab('orders')}
                        className="text-xs text-[#064e3b] hover:underline"
                      >
                        Zobrazit všech {orders.length}
                      </button>
                    </h4>

                    <div className="border border-stone-200 rounded-xl overflow-hidden divide-y divide-stone-100 bg-white">
                      {orders.slice(0, 3).map((order) => (
                        <div
                          key={order.id}
                          className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-stone-900">
                                {order.orderNumber}
                              </span>
                              <span className="text-stone-400">·</span>
                              <span className="font-semibold text-stone-800">
                                {order.customer.fullName}
                              </span>
                              <span className="text-stone-400">·</span>
                              <span className="text-stone-500 uppercase">{order.deliveryMethod}</span>
                            </div>
                            <div className="text-stone-500 mt-1">
                              {order.items.map((i) => `${i.name[currentLang]} (${i.selectedWeight})`).join(', ')}
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="font-mono font-bold text-stone-900 text-sm">
                              {order.total} {t.currencyCz}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                order.status === 'delivered'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : order.status === 'shipped'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {order.status === 'new'
                                ? t.statusNew
                                : order.status === 'processing'
                                ? t.statusProcessing
                                : order.status === 'shipped'
                                ? t.statusShipped
                                : order.status === 'delivered'
                                ? t.statusDelivered
                                : t.statusCancelled}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ORDERS */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-4 sm:p-5 rounded-xl border border-stone-200 bg-white space-y-3 hover:border-stone-300 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-[#064e3b]">
                                {order.orderNumber}
                              </span>
                              <span className="text-stone-300">·</span>
                              <span className="text-xs text-stone-400">
                                {new Date(order.createdAt).toLocaleString('cs-CZ')}
                              </span>
                            </div>
                            <div className="text-sm font-semibold text-stone-900 mt-0.5">
                              {order.customer.fullName} · {order.customer.phone} · {order.customer.email}
                            </div>
                          </div>

                          {/* Order Status Changer */}
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-stone-500 font-medium">Stav:</span>
                            <select
                              value={order.status}
                              onChange={(e) =>
                                handleStatusChange(order.id, e.target.value as OrderStatus)
                              }
                              className="text-xs font-semibold px-2.5 py-1 rounded-lg border border-stone-300 bg-stone-50 focus:ring-2 focus:ring-[#064e3b]"
                            >
                              <option value="new">{t.statusNew}</option>
                              <option value="processing">{t.statusProcessing}</option>
                              <option value="shipped">{t.statusShipped}</option>
                              <option value="delivered">{t.statusDelivered}</option>
                              <option value="cancelled">{t.statusCancelled}</option>
                            </select>
                          </div>
                        </div>

                        {/* Customer Delivery Details */}
                        <div className="text-xs text-stone-600 bg-stone-50 p-2.5 rounded-lg flex flex-wrap gap-x-4 gap-y-1">
                          <span>
                            <strong>Doručení:</strong> {order.deliveryMethod.toUpperCase()} (
                            {order.customer.pickupPointName || `${order.customer.street}, ${order.customer.city}`})
                          </span>
                          <span>
                            <strong>Platba:</strong> {order.paymentMethod.toUpperCase()}
                          </span>
                          {order.customer.note && (
                            <span className="w-full text-amber-800">
                              <strong>Poznámka:</strong> {order.customer.note}
                            </span>
                          )}
                        </div>

                        {/* Items */}
                        <div className="space-y-1 text-xs">
                          {order.items.map((i) => (
                            <div key={i.id} className="flex justify-between text-stone-700">
                              <span>
                                {i.name[currentLang]} ({i.selectedWeight}) × {i.quantity}
                              </span>
                              <span className="font-mono font-medium">
                                {i.unitPrice * i.quantity} {t.currencyCz}
                              </span>
                            </div>
                          ))}
                          <div className="flex justify-between font-bold text-stone-900 pt-1 border-t border-stone-100 text-sm">
                            <span>Celkem k úhradě</span>
                            <span className="font-mono text-[#064e3b]">{order.total} {t.currencyCz}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: PRODUCTS */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="p-4 rounded-xl border border-stone-200 bg-white flex flex-col justify-between space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="text-sm font-bold text-stone-900">
                              {product.name[currentLang]}
                            </h4>
                            <div className="text-xs text-stone-500 font-mono mt-0.5">
                              250g: {product.prices['250g']} Kč · 500g: {product.prices['500g']} Kč · 1kg: {product.prices['1kg']} Kč
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => {
                                setEditingProduct(product);
                                setIsEditingProduct(true);
                              }}
                              className="p-1 text-stone-400 hover:text-stone-900 rounded"
                              title={t.adminEditProduct}
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-1 text-stone-400 hover:text-rose-600 rounded"
                              title="Smazat produkt"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Stock toggle and category */}
                        <div className="flex items-center justify-between text-xs pt-2 border-t border-stone-100">
                          <span className="text-stone-500 capitalize">{product.category}</span>

                          <button
                            onClick={() => handleToggleStock(product)}
                            className={`px-2.5 py-0.5 rounded-md font-semibold text-[11px] transition-colors ${
                              product.stockStatus === 'in_stock'
                                ? 'bg-emerald-100 text-emerald-800'
                                : product.stockStatus === 'low_stock'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-stone-200 text-stone-700'
                            }`}
                          >
                            {product.stockStatus === 'in_stock'
                              ? 'Skladem'
                              : product.stockStatus === 'low_stock'
                              ? 'Poslední kusy'
                              : 'Vyprodáno'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Sub-modal: Add / Edit Product */}
        {isEditingProduct && (
          <div className="fixed inset-0 z-60 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <h3 className="text-lg font-bold font-display text-stone-900">
                  {editingProduct?.id ? t.adminEditProduct : t.adminAddProduct}
                </h3>
                <button
                  onClick={() => setIsEditingProduct(false)}
                  className="p-1 text-stone-400 hover:text-stone-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Název sladkosti (Česky) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProduct?.name?.cs || ''}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        name: {
                          ...(editingProduct?.name || { cs: '', en: '', ar: '' }),
                          cs: e.target.value,
                        },
                      })
                    }
                    placeholder="např. Pistáciová Baklava Deluxe"
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">
                      Název (Anglicky)
                    </label>
                    <input
                      type="text"
                      value={editingProduct?.name?.en || ''}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          name: {
                            ...(editingProduct?.name || { cs: '', en: '', ar: '' }),
                            en: e.target.value,
                          },
                        })
                      }
                      placeholder="e.g. Pistachio Baklava"
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">
                      Název (Arabsky)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={editingProduct?.name?.ar || ''}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          name: {
                            ...(editingProduct?.name || { cs: '', en: '', ar: '' }),
                            ar: e.target.value,
                          },
                        })
                      }
                      placeholder="بقلاوة بالفستق"
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm font-arabic"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">
                      Základní cena za 250g (Kč) *
                    </label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={editingProduct?.basePrice || 250}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          basePrice: Number(e.target.value),
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">
                      Kategorie *
                    </label>
                    <select
                      value={editingProduct?.category || 'pistachio'}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          category: e.target.value as any,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
                    >
                      <option value="pistachio">Pistáciové speciality</option>
                      <option value="nut_free">Bez ořechů</option>
                      <option value="vegan">Veganské</option>
                      <option value="gift_boxes">Dárkové kazety</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Stav skladu
                  </label>
                  <select
                    value={editingProduct?.stockStatus || 'in_stock'}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stockStatus: e.target.value as StockStatus,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
                  >
                    <option value="in_stock">Skladem (In stock)</option>
                    <option value="low_stock">Poslední kusy (Low stock)</option>
                    <option value="out_of_stock">Vyprodáno (Out of stock)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block font-semibold text-stone-700">
                    Fotografie produktu (výběr z galerie nebo vlastní URL)
                  </label>
                  <select
                    value={
                      [
                        'baklava_pistachio',
                        'kunafa_cheese',
                        'maamoul_dates',
                        'halawet_jibn',
                        'barazek_sesame',
                        'royal_box',
                        'asawer_pistachio',
                        'namoura_cake',
                      ].includes(editingProduct?.image || '')
                        ? editingProduct?.image
                        : 'custom'
                    }
                    onChange={(e) => {
                      if (e.target.value !== 'custom') {
                        setEditingProduct({
                          ...editingProduct,
                          image: e.target.value,
                        });
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
                  >
                    <option value="baklava_pistachio">Pistáciová Baklava (Foto)</option>
                    <option value="kunafa_cheese">Sýrové Knafeh (Foto)</option>
                    <option value="maamoul_dates">Maamoul s datlemi (Foto)</option>
                    <option value="halawet_jibn">Halawet El Jibn (Foto)</option>
                    <option value="barazek_sesame">Barazek Sezamové (Foto)</option>
                    <option value="royal_box">Dárková Kazeta Damascus (Foto)</option>
                    <option value="asawer_pistachio">Asawer Filo Hnízda (Foto)</option>
                    <option value="namoura_cake">Namoura Mandlový Koláč (Foto)</option>
                    <option value="custom">Vlastní URL obrázku níže</option>
                  </select>
                  <input
                    type="text"
                    value={editingProduct?.image || ''}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        image: e.target.value,
                      })
                    }
                    placeholder="https://... nebo klíč fotografie"
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-mono text-stone-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">
                    Krátký popis (Česky)
                  </label>
                  <textarea
                    rows={2}
                    value={editingProduct?.shortDescription?.cs || ''}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        shortDescription: {
                          ...(editingProduct?.shortDescription || { cs: '', en: '', ar: '' }),
                          cs: e.target.value,
                        },
                      })
                    }
                    placeholder="Popište lahodnou chuť a křupavost..."
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingProduct(false)}
                    className="px-4 py-2 border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-50"
                  >
                    {t.adminCancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#064e3b] text-white font-semibold rounded-lg hover:bg-[#043629]"
                  >
                    {t.adminSave}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
