'use client';

import React, { useState } from 'react';
import { PARTY_COMBOS, MenuItem } from '@/data/menu';
import { useCart, MIN_ORDER_QTY } from '@/context/CartContext';
import { CONTACT_INFO } from '@/data/services';
import { Utensils, ShoppingBag, Plus, Minus, MessageCircle, Calendar, X, ArrowRight, CheckCircle2 } from 'lucide-react';

export const PartyCombosSection: React.FC = () => {
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [quickOrderItem, setQuickOrderItem] = useState<MenuItem | null>(null);
  const [quickOrderQty, setQuickOrderQty] = useState<number>(MIN_ORDER_QTY);

  const { addToCart, updateQuantity, getItemQuantity } = useCart();

  const getDietaryBadge = (dietary?: MenuItem['dietary']) => {
    switch (dietary) {
      case 'veg':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#15803D] bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#15803D]"></span>
            Veg Combo
          </span>
        );
      case 'non-veg':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#B91C1C] bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#B91C1C]"></span>
            Non-Veg Combo
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="party-combos" className="py-12 bg-white rounded-3xl border border-[#EAE1D3] shadow-md p-6 sm:p-10 mb-16">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <span className="inline-block text-xs font-extrabold text-[#E85D04] uppercase tracking-widest bg-[#E85D04]/10 px-3.5 py-1 rounded-full border border-[#E85D04]/20">
          Party Orders
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3B1C47] tracking-tight">
          Exclusive Party Combo Meals
        </h2>
        <p className="text-base sm:text-lg font-medium text-[#3B1C47] pt-1">
          Our combo meals are specially available for party orders.
        </p>
        <p className="text-xs sm:text-sm text-[#5F4E64] max-w-2xl mx-auto leading-relaxed">
          Generous combination meal boxes packed with authentic South Indian dishes, specially crafted for birthdays, housewarmings, pujas, and group celebrations in Belgium. <strong className="text-[#E85D04]">Minimum order quantity is 10 for all orders.</strong>
        </p>
      </div>

      {/* Date Selector Bar */}
      <div className="max-w-md mx-auto mb-8 bg-[#FAF6F0] p-3.5 rounded-2xl border border-[#EAE1D3] shadow-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#3B1C47]">
          <Calendar className="w-4 h-4 text-[#E85D04]" />
          <span>Party Date Required:</span>
        </div>
        <input
          type="date"
          min={todayStr}
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3 py-1.5 text-xs font-bold text-[#3B1C47] bg-white rounded-xl border border-[#EAE1D3] focus:outline-none focus:border-[#E85D04] cursor-pointer"
        />
      </div>

      {/* Combos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {PARTY_COMBOS.map((item) => {
          const itemQty = getItemQuantity(item.id);

          return (
            <div
              key={item.id}
              className="bg-[#FAF6F0] rounded-2xl p-6 border-2 border-[#E85D04]/30 shadow-xs hover:shadow-md hover:border-[#E85D04] transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Header line: Title & Badges */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04] bg-[#E85D04]/10 px-2 py-0.5 rounded-md inline-block">
                      Exclusive Party Combo
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#3B1C47] leading-snug">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {getDietaryBadge(item.dietary)}
                    {item.isPopular && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                        Popular
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                {item.description && (
                  <p className="text-sm text-[#5F4E64] leading-relaxed">
                    {item.description}
                  </p>
                )}

                {/* Included Items List */}
                {item.includes && item.includes.length > 0 && (
                  <div className="pt-2">
                    <div className="bg-white rounded-xl p-3.5 border border-[#EAE1D3] space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#E85D04] flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5" />
                        Included in this Party Combo:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-[#3B1C47]">
                        {item.includes.map((incItem, idx) => (
                          <li key={idx} className="flex items-center gap-1.5 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                            <span>{incItem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 mt-4 border-t border-[#EAE1D3] flex flex-wrap items-center justify-between gap-3">
                
                {/* Add to Cart & Counter Actions */}
                {itemQty === 0 ? (
                  <button
                    onClick={() => addToCart(item)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E85D04] hover:bg-[#D05000] text-white font-bold text-xs shadow-sm transition-all active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Combo to Cart</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 bg-white rounded-xl p-1 border border-[#E85D04] shadow-xs">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1.5 rounded-lg bg-[#FAF6F0] text-[#3B1C47] hover:bg-[#E85D04]/10 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    
                    <span className="px-2 text-xs font-extrabold text-[#3B1C47]">
                      {itemQty} combo{itemQty > 1 ? 's' : ''} in cart
                    </span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1.5 rounded-lg bg-[#E85D04] text-white hover:bg-[#D05000] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Quick WhatsApp Order Button */}
                <button
                  onClick={() => {
                    setQuickOrderItem(item);
                    setQuickOrderQty(MIN_ORDER_QTY);
                  }}
                  className="text-xs font-semibold text-[#5F4E64] hover:text-[#25D366] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Quick WhatsApp Order</span>
                </button>

              </div>

            </div>
          );
        })}
      </div>

      {/* Quick Order Modal */}
      {quickOrderItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 relative border border-[#EAE1D3]">
            <button
              onClick={() => setQuickOrderItem(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-[#E85D04] uppercase tracking-wider">
                Quick Party Combo Order
              </span>
              <h3 className="font-serif text-xl font-bold text-[#3B1C47]">
                {quickOrderItem.name}
              </h3>
            </div>

            {/* Order Date Selector */}
            <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#EAE1D3] space-y-2">
              <label htmlFor="quick-combo-date" className="flex items-center gap-2 text-xs font-bold text-[#3B1C47]">
                <Calendar className="w-4 h-4 text-[#E85D04]" />
                <span>Party Event Date <span className="text-red-500">*</span></span>
              </label>
              <input
                id="quick-combo-date"
                type="date"
                min={todayStr}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs font-bold text-[#3B1C47] bg-white rounded-xl border border-[#EAE1D3] focus:outline-none focus:border-[#E85D04] cursor-pointer"
                required
              />
            </div>

            {/* Policy Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-900">
              Note: Minimum order quantity is <strong>10</strong> for all orders.
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-[#EAE1D3]">
              <span className="text-xs font-bold text-[#3B1C47]">Number of Combo Boxes:</span>
              <div className="flex items-center gap-3 bg-[#FAF6F0] rounded-xl p-1 border border-[#EAE1D3]">
                <button
                  onClick={() => setQuickOrderQty((q) => Math.max(MIN_ORDER_QTY, q - 1))}
                  className="p-1.5 rounded-lg bg-white text-[#3B1C47] hover:bg-[#E85D04]/10 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-extrabold text-[#3B1C47]">
                  {quickOrderQty}
                </span>
                <button
                  onClick={() => setQuickOrderQty((q) => q + 1)}
                  className="p-1.5 rounded-lg bg-[#E85D04] text-white hover:bg-[#D05000] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* WhatsApp Send Button */}
            <a
              href={`https://wa.me/${CONTACT_INFO.phoneClean}?text=${encodeURIComponent(
                `Hi Mini's Kitchen! 🎉\nI would like to place a Party Combo order:\n\n📅 Required Party Date: ${selectedDate}\n• ${quickOrderItem.name} × ${quickOrderQty} box(es)\n\nPlease confirm availability and delivery/pickup timing. Thank you!`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setQuickOrderItem(null)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all group"
            >
              <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
              <span>Order Party Combo via WhatsApp</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      )}

    </section>
  );
};
