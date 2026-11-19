import React, { useState } from 'react';
import { CartItem, CustomerDetails, DeliveryMethodId, Language, Order, PaymentMethodId } from '../types';
import { useI18n } from '../i18n/translations';
import {
  CZK_TO_EUR_RATE,
  DELIVERY_OPTIONS,
  FREE_SHIPPING_THRESHOLD,
  PAYMENT_OPTIONS,
} from '../data/seedProducts';
import { storageService } from '../services/storage';
import {
  X,
  ShieldCheck,
  Truck,
  CreditCard,
  MapPin,
  CheckCircle2,
  Lock,
  ArrowRight,
  Info,
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currentLang: Language;
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  currentLang,
  onOrderCompleted,
}) => {
  const t = useI18n(currentLang);

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    email: '',
    phone: '+420 ',
    street: '',
    city: '',
    zip: '',
    note: '',
    pickupPointName: '',
  });

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethodId>('zasilkovna');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  // Selected delivery option
  const selectedDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === deliveryMethod) || DELIVERY_OPTIONS[0];
  const isFreeDelivery = selectedDelivery.freeAboveThreshold && subtotal >= FREE_SHIPPING_THRESHOLD;
  const actualDeliveryFee = isFreeDelivery ? 0 : selectedDelivery.price;

  // Selected payment option
  const selectedPayment =
    PAYMENT_OPTIONS.find((p) => p.id === paymentMethod) || PAYMENT_OPTIONS[0];
  const paymentFee = selectedPayment.fee;

  const total = subtotal + actualDeliveryFee + paymentFee;
  const approxEur = (total * CZK_TO_EUR_RATE).toFixed(2);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!customer.fullName.trim()) errs.fullName = 'Vyplňte prosím vaše jméno.';
    if (!customer.email.trim() || !customer.email.includes('@'))
      errs.email = 'Zadejte platný e-mail.';
    if (!customer.phone.trim() || customer.phone.trim().length < 9)
      errs.phone = 'Zadejte platný telefon (+420...).';

    // If delivery is address-based, require street and city
    if (deliveryMethod === 'dpd') {
      if (!customer.street.trim()) errs.street = 'Zadejte ulici a číslo popisné.';
      if (!customer.city.trim()) errs.city = 'Zadejte město.';
      if (!customer.zip.trim()) errs.zip = 'Zadejte PSČ.';
    }

    // If Zásilkovna, require pickup point
    if (deliveryMethod === 'zasilkovna' && !customer.pickupPointName?.trim()) {
      errs.pickupPoint = 'Uveďte název výdejního místa nebo Z-BOXu.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newOrder: Order = {
        id: `ord-${Date.now().toString().slice(-6)}`,
        orderNumber: `AL-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        customer,
        items: cartItems,
        subtotal,
        deliveryMethod,
        deliveryFee: actualDeliveryFee,
        paymentMethod,
        paymentFee,
        total,
        status: 'new',
      };

      storageService.addOrder(newOrder);
      setIsSubmitting(false);
      onOrderCompleted(newOrder);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-stone-200 flex items-center justify-between bg-[#fdfbf7]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#064e3b] text-white">
              <Lock className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-stone-900 font-display">
                {t.checkoutTitle}
              </h2>
              <div className="text-xs text-stone-500 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Bezpečný nákup v ČR · Garance čerstvosti</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-100 transition-colors"
            aria-label="Close checkout"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Step 1: Customer Contact & Delivery Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider flex items-center gap-2 border-b border-stone-100 pb-2">
              <span className="w-5 h-5 rounded-full bg-[#064e3b] text-white text-xs flex items-center justify-center font-mono">
                1
              </span>
              <span>{t.stepCustomer}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {t.fullName} *
                </label>
                <input
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder={t.fullNamePlaceholder}
                  className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-stone-50/50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#064e3b] transition-all ${
                    errors.fullName ? 'border-rose-500' : 'border-stone-200'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {t.email} *
                </label>
                <input
                  type="email"
                  required
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder={t.emailPlaceholder}
                  className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-stone-50/50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#064e3b] transition-all ${
                    errors.email ? 'border-rose-500' : 'border-stone-200'
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {t.phone} (pro avízo o doručení) *
                </label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder={t.phonePlaceholder}
                  className={`w-full px-3.5 py-2 text-sm font-mono rounded-lg border bg-stone-50/50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#064e3b] transition-all ${
                    errors.phone ? 'border-rose-500' : 'border-stone-200'
                  }`}
                />
                {errors.phone && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Address fields for DPD or home delivery */}
            {deliveryMethod === 'dpd' && (
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.street} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.street}
                    onChange={(e) => setCustomer({ ...customer, street: e.target.value })}
                    placeholder={t.streetPlaceholder}
                    className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-stone-50/50 focus:bg-white focus:ring-2 focus:ring-[#064e3b] ${
                      errors.street ? 'border-rose-500' : 'border-stone-200'
                    }`}
                  />
                  {errors.street && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.street}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.city} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder={t.cityPlaceholder}
                    className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-stone-50/50 focus:bg-white focus:ring-2 focus:ring-[#064e3b] ${
                      errors.city ? 'border-rose-500' : 'border-stone-200'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    {t.zip} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.zip}
                    onChange={(e) => setCustomer({ ...customer, zip: e.target.value })}
                    placeholder={t.zipPlaceholder}
                    className={`w-full px-3.5 py-2 text-sm font-mono rounded-lg border bg-stone-50/50 focus:bg-white focus:ring-2 focus:ring-[#064e3b] ${
                      errors.zip ? 'border-rose-500' : 'border-stone-200'
                    }`}
                  />
                </div>
              </div>
            )}

            {/* Zásilkovna Pickup Point specification */}
            {deliveryMethod === 'zasilkovna' && (
              <div className="pt-2">
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {t.pickupPointLabel} *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={customer.pickupPointName || ''}
                    onChange={(e) =>
                      setCustomer({ ...customer, pickupPointName: e.target.value })
                    }
                    placeholder={t.pickupPointPlaceholder}
                    className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-stone-50/50 focus:bg-white focus:ring-2 focus:ring-[#064e3b] ${
                      errors.pickupPoint ? 'border-rose-500' : 'border-stone-200'
                    }`}
                  />
                  <MapPin className="w-4 h-4 text-stone-400 absolute right-3 top-2.5" />
                </div>
                {errors.pickupPoint ? (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.pickupPoint}</p>
                ) : (
                  <p className="text-[11px] text-stone-500 mt-1">
                    Zadejte adresu nebo název jakékoliv pobočky Zásilkovny / Z-BOXu v ČR.
                  </p>
                )}
              </div>
            )}

            {/* Optional Order Note */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                {t.orderNote}
              </label>
              <textarea
                rows={2}
                value={customer.note || ''}
                onChange={(e) => setCustomer({ ...customer, note: e.target.value })}
                placeholder={t.orderNotePlaceholder}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-stone-200 bg-stone-50/50 focus:bg-white focus:ring-2 focus:ring-[#064e3b]"
              />
            </div>
          </div>

          {/* Step 2: Shipping Method Options */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider flex items-center gap-2 border-b border-stone-100 pb-2">
              <span className="w-5 h-5 rounded-full bg-[#064e3b] text-white text-xs flex items-center justify-center font-mono">
                2
              </span>
              <span>{t.stepDelivery}</span>
            </h3>

            <div className="space-y-2.5">
              {DELIVERY_OPTIONS.map((option) => {
                const isFree = option.freeAboveThreshold && subtotal >= FREE_SHIPPING_THRESHOLD;
                const cost = isFree ? 0 : option.price;

                return (
                  <label
                    key={option.id}
                    className={`flex items-start justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                      deliveryMethod === option.id
                        ? 'border-[#064e3b] bg-emerald-50/40 ring-1 ring-[#064e3b]'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="delivery"
                        checked={deliveryMethod === option.id}
                        onChange={() => setDeliveryMethod(option.id)}
                        className="mt-1 accent-[#064e3b]"
                      />
                      <div>
                        <div className="text-sm font-semibold text-stone-900">
                          {option.name[currentLang]}
                        </div>
                        <div className="text-xs text-stone-500 mt-0.5">
                          {option.description[currentLang]}
                        </div>
                        <div className="text-[11px] text-emerald-800 font-medium mt-1 flex items-center gap-1">
                          <Truck className="w-3 h-3" />
                          <span>{option.transitTime[currentLang]}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-sm font-mono font-bold text-stone-900 shrink-0 ml-3">
                      {cost === 0 ? (
                        <span className="text-emerald-700 font-sans font-semibold">ZDARMA</span>
                      ) : (
                        `${cost} ${t.currencyCz}`
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Step 3: Payment Method Options */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider flex items-center gap-2 border-b border-stone-100 pb-2">
              <span className="w-5 h-5 rounded-full bg-[#064e3b] text-white text-xs flex items-center justify-center font-mono">
                3
              </span>
              <span>{t.stepPayment}</span>
            </h3>

            <div className="space-y-2.5">
              {PAYMENT_OPTIONS.map((payment) => (
                <label
                  key={payment.id}
                  className={`flex items-start justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === payment.id
                      ? 'border-[#064e3b] bg-emerald-50/40 ring-1 ring-[#064e3b]'
                      : 'border-stone-200 hover:border-stone-300 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === payment.id}
                      onChange={() => setPaymentMethod(payment.id)}
                      className="mt-1 accent-[#064e3b]"
                    />
                    <div>
                      <div className="text-sm font-semibold text-stone-900">
                        {payment.name[currentLang]}
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {payment.description[currentLang]}
                      </div>
                    </div>
                  </div>

                  <div className="text-sm font-mono font-bold text-stone-900 shrink-0 ml-3">
                    {payment.fee === 0 ? (
                      <span className="text-emerald-700 font-sans font-semibold">0 Kč</span>
                    ) : (
                      `+${payment.fee} ${t.currencyCz}`
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Order Totals Summary */}
          <div className="p-4 rounded-xl bg-stone-100 border border-stone-200/80 space-y-2 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>{t.cartSubtotal} ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} ks)</span>
              <span className="font-mono font-medium">{subtotal} {t.currencyCz}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Doprava ({selectedDelivery.name[currentLang]})</span>
              <span className="font-mono font-medium">
                {actualDeliveryFee === 0 ? '0 Kč' : `${actualDeliveryFee} ${t.currencyCz}`}
              </span>
            </div>
            {paymentFee > 0 && (
              <div className="flex justify-between text-stone-600">
                <span>Poplatek za platbu (Dobírka)</span>
                <span className="font-mono font-medium">+{paymentFee} {t.currencyCz}</span>
              </div>
            )}
            <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline text-base font-bold text-stone-900">
              <span>{t.cartTotal}</span>
              <div className="text-right">
                <span className="font-mono text-xl text-[#064e3b]">{total} {t.currencyCz}</span>
                <div className="text-xs font-mono font-normal text-stone-500">
                  {t.approxEur.replace('{amount}', approxEur)}
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2 space-y-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#064e3b] hover:bg-[#043629] text-white font-bold text-base rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span>{t.orderProcessing}</span>
              ) : (
                <>
                  <span>{t.completeOrder}</span>
                  <ArrowRight className="w-5 h-5 text-amber-300" />
                </>
              )}
            </button>
            <p className="text-center text-xs text-stone-400">
              Odesláním objednávky souhlasíte s obchodními podmínkami a ochranou osobních údajů.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
