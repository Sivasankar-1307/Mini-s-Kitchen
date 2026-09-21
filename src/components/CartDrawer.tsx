'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, X, Plus, Minus, Trash2, MessageCircle, ArrowRight, Calendar } from 'lucide-react';
import { CONTACT_INFO } from '@/data/services';

export const CartDrawer: React.FC = () => {
  const pathname = usePathname();
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, clearCart, totalCount } = useCart();
  
  // Format today's date as YYYY-MM-DD for date picker default & min
  const todayStr = new Date().toISOString().split('T')[0];
  const [orderDate, setOrderDate] = useState<string>(todayStr);

  if (pathname?.startsWith('/admin') || !isCartOpen) return null;

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    let message = `Hi Mini's Kitchen! 🍛\nI would like to place an order:\n\n`;

    if (orderDate) {
      message += `📅 Required Order Date: ${orderDate}\n\n`;
    }

    cart.forEach((cartItem) => {
      const portionText = cartItem.item.quantity ? ` (Portion: ${cartItem.item.quantity})` : '';
      message += `• ${cartItem.item.name}${portionText} × ${cartItem.quantity}\n`;
    });

    message += `\nTotal Items: ${cart.length} dish types (${totalCount} total portions)\n`;
    message += `Please let me know availability and pickup/delivery timing. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.phoneClean}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 bg-[#3B1C47] text-white flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#E85D04] rounded-xl text-white">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold">Your Food Cart</h2>
                <p className="text-xs text-purple-200">
                  {totalCount === 0 ? 'No items selected' : `${totalCount} item${totalCount > 1 ? 's' : ''} in cart`}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-lg text-purple-200 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Content Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FAF6F0]/50">
            {/* Policy Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2">
              <span className="font-extrabold text-[#E85D04] shrink-0">Note:</span>
              <span>Minimum order quantity is <strong>10</strong> for all orders.</span>
            </div>

            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center border border-amber-200 text-[#E85D04]">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-[#3B1C47]">Your Cart is Empty</h3>
                  <p className="text-xs text-[#5F4E64] max-w-xs">
                    Browse our authentic Indian menu items and click &quot;Add to Cart&quot; to build your order!
                  </p>
                </div>
                <Link
                  href="/menu"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#3B1C47] text-white font-semibold text-xs shadow-xs hover:bg-[#2D1236] transition-all mt-2"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="w-4 h-4 text-[#E85D04]" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-4 border border-[#EAE1D3] shadow-xs flex items-center justify-between gap-3"
                  >
                    <div className="flex-1 space-y-1">
                      <h4 className="font-serif text-sm font-bold text-[#3B1C47] leading-snug">
                        {item.name}
                      </h4>
                      {item.quantity && (
                        <p className="text-[11px] text-[#E85D04] font-medium">
                          Portion: {item.quantity}
                        </p>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-[#FAF6F0] rounded-lg border border-[#EAE1D3] p-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 rounded-md hover:bg-white text-[#3B1C47] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-[#3B1C47]">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 rounded-md hover:bg-white text-[#3B1C47] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {cart.length > 0 && (
            <div className="p-6 bg-white border-t border-[#EAE1D3] space-y-3 shadow-lg">
              <div className="flex items-center justify-between text-xs text-[#5F4E64]">
                <span>Total Items Selected</span>
                <span className="font-bold text-[#3B1C47]">{totalCount} portions (Min. 10 per order)</span>
              </div>

              {/* Order Date Selection */}
              <div className="bg-[#FAF6F0] p-3 rounded-xl border border-[#EAE1D3] space-y-1.5">
                <label htmlFor="cart-order-date" className="flex items-center justify-between text-xs font-bold text-[#3B1C47]">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#E85D04]" />
                    <span>Order Date Needed</span>
                  </span>
                  <span className="text-[10px] font-normal text-[#5F4E64]">Specify date</span>
                </label>
                <input
                  id="cart-order-date"
                  type="date"
                  min={todayStr}
                  value={orderDate}
                  onChange={(e) => setOrderDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-bold text-[#3B1C47] bg-white rounded-lg border border-[#EAE1D3] focus:outline-none focus:border-[#E85D04] cursor-pointer"
                />
              </div>

              {/* Order via WhatsApp Button */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md transition-all group"
              >
                <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
                <span>Order Whole Cart via WhatsApp</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={clearCart}
                  className="text-xs text-gray-400 hover:text-red-500 underline transition-colors"
                >
                  Clear Cart
                </button>
                <span className="text-[10px] text-gray-400">
                  Sends formatted order directly to Mini&apos;s Kitchen
                </span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
