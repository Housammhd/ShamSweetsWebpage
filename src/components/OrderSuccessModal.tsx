import React from 'react';
import { Language, Order } from '../types';
import { useI18n } from '../i18n/translations';
import { CheckCircle2, Printer, ArrowRight, Package, Calendar, Clock } from 'lucide-react';

interface OrderSuccessModalProps {
  order: Order | null;
  currentLang: Language;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  currentLang,
  onClose,
}) => {
  const t = useI18n(currentLang);

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Header */}
        <div className="p-6 sm:p-8 text-center bg-gradient-to-b from-emerald-50/80 to-white border-b border-stone-100">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center mb-4 ring-8 ring-emerald-50">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-display text-stone-900">
            {t.orderSuccessTitle}
          </h2>
          <p className="text-sm text-stone-600 mt-1 max-w-md mx-auto">
            {t.orderSuccessSubtitle}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 bg-stone-100 px-3.5 py-1.5 rounded-lg border border-stone-200 text-xs font-mono font-bold text-[#064e3b]">
            <span>{t.orderNumberLabel}:</span>
            <span>{order.orderNumber}</span>
          </div>
        </div>

        {/* Itemized Receipt Details */}
        <div className="overflow-y-auto p-6 space-y-5 text-sm">
          {/* Status Tracker */}
          <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-center gap-3 text-xs text-stone-700">
            <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
            <div>
              <span className="font-semibold text-emerald-950 block">Čerstvá výroba do 24 hodin:</span>
              <span className="text-stone-600">
                Vaše cukroví bude upečeno v nejbližším ranním cyklu a předáno kurýrovi v termo obalu.
              </span>
            </div>
          </div>

          {/* Delivery & Customer Info */}
          <div className="grid grid-cols-2 gap-3 text-xs bg-stone-50 p-3.5 rounded-xl border border-stone-200/80">
            <div>
              <span className="text-stone-400 block font-medium">Zákazník:</span>
              <span className="font-semibold text-stone-900">{order.customer.fullName}</span>
              <div className="text-stone-500 font-mono">{order.customer.phone}</div>
            </div>
            <div>
              <span className="text-stone-400 block font-medium">Doručení:</span>
              <span className="font-semibold text-stone-900 uppercase">{order.deliveryMethod}</span>
              <div className="text-stone-500 truncate">
                {order.customer.pickupPointName || `${order.customer.street}, ${order.customer.city}`}
              </div>
            </div>
          </div>

          {/* Items breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase text-stone-400 tracking-wider mb-2">
              {t.orderSummary}
            </h4>
            <div className="divide-y divide-stone-100 border border-stone-100 rounded-lg overflow-hidden">
              {order.items.map((item) => (
                <div key={item.id} className="p-3 flex items-center justify-between text-xs bg-white">
                  <div>
                    <span className="font-semibold text-stone-900">
                      {item.name[currentLang]}
                    </span>
                    <span className="text-stone-500 ml-1.5 font-mono">
                      ({item.selectedWeight}) × {item.quantity}
                    </span>
                  </div>
                  <div className="font-mono font-semibold text-stone-900">
                    {item.unitPrice * item.quantity} {t.currencyCz}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Financial summary */}
          <div className="space-y-1.5 text-xs text-stone-600 pt-2 border-t border-stone-100">
            <div className="flex justify-between">
              <span>Mezisoučet</span>
              <span className="font-mono">{order.subtotal} {t.currencyCz}</span>
            </div>
            <div className="flex justify-between">
              <span>Doprava</span>
              <span className="font-mono">{order.deliveryFee === 0 ? 'ZDARMA' : `${order.deliveryFee} ${t.currencyCz}`}</span>
            </div>
            {order.paymentFee > 0 && (
              <div className="flex justify-between">
                <span>Poplatek za platbu</span>
                <span className="font-mono">+{order.paymentFee} {t.currencyCz}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-stone-900 pt-1.5 border-t border-stone-200">
              <span>Celkem zaplaceno</span>
              <span className="font-mono text-base text-[#064e3b]">{order.total} {t.currencyCz}</span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-5 border-t border-stone-200 bg-[#fdfbf7] flex items-center justify-between gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-50 border border-stone-200 rounded-lg flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.printReceipt}</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-bold text-white bg-[#064e3b] hover:bg-[#043629] rounded-lg shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>{t.backToShop}</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
          </button>
        </div>
      </div>
    </div>
  );
};
