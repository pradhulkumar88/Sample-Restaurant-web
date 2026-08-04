import React, { useState } from 'react';
import { QrCode, ShoppingBag, Plus, Minus, Send, Sparkles, Utensils, Check } from 'lucide-react';
import { menuCategories, menuDishes } from '../../data/menuData';
import { restaurantData } from '../../data/restaurantData';
import { useToast } from '../../context/ToastContext';

export const MinimalQRMenu = ({ openQRModal }) => {
  const { showToast } = useToast();
  const [selectedCat, setSelectedCat] = useState('all');
  const [orderBag, setOrderBag] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const filteredDishes = selectedCat === 'all'
    ? menuDishes
    : menuDishes.filter(d => d.category === selectedCat);

  const addToBag = (dish) => {
    setOrderBag(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item => item.id === dish.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...dish, qty: 1 }];
    });
    showToast(`Added ${dish.name} to order bag`, 'success');
  };

  const updateQty = (id, delta) => {
    setOrderBag(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const totalItems = orderBag.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = orderBag.reduce((sum, i) => sum + (i.price * i.qty), 0);

  const handleSendWaiterWhatsApp = () => {
    if (orderBag.length === 0) return;

    let text = `Hello D'PARKZ Waiter, here is our Table Order:\n\n`;
    orderBag.forEach(item => {
      text += `• ${item.name} x ${item.qty} = ₹${item.price * item.qty}\n`;
    });
    text += `\n*Total Amount:* ₹${totalPrice}\nThank you!`;

    const url = `https://wa.me/${restaurantData.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#070c0a] text-slate-100 pb-28">
      {/* Table Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0e1d17] to-amber-950 border-b border-amber-500/30 py-4 px-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/logo.jpg"
              alt="D'PARKZ Logo"
              className="w-9 h-9 rounded-full object-cover border border-amber-400/50 shadow-md"
            />
            <div>
              <h1 className="font-luxury text-lg font-bold text-amber-300">D'PARKZ Table Menu</h1>
              <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">Table #05 • Scan & Dine</p>
            </div>
          </div>

          <button
            onClick={openQRModal}
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-amber-300 text-xs font-semibold flex items-center gap-1.5 shadow-sm"
          >
            <QrCode className="w-3.5 h-3.5" />
            Get Standee
          </button>
        </div>
      </div>

      {/* Category Horizontal Scroll Pills */}
      <div className="sticky top-0 z-30 bg-[#070c0a]/95 backdrop-blur-md py-3 px-4 border-b border-white/10">
        <div className="max-w-md mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCat === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-white/5 text-slate-300 border border-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Large Food Cards */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        {filteredDishes.map((dish) => {
          const bagItem = orderBag.find(i => i.id === dish.id);

          return (
            <div key={dish.id} className="glass-card rounded-2xl p-4 flex gap-4 items-center border border-white/10">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-24 h-24 rounded-xl object-cover shrink-0 border border-white/10"
              />

              <div className="flex-1 flex flex-col justify-between h-full space-y-1">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-400' : 'bg-rose-500'}`} />
                    <h3 className="font-bold text-sm text-slate-100 leading-snug">{dish.name}</h3>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{dish.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-luxury text-base font-bold gold-gradient-text">₹{dish.price}</span>

                  {bagItem ? (
                    <div className="flex items-center gap-2 bg-amber-500 text-slate-950 px-2 py-1 rounded-xl font-bold text-xs">
                      <button onClick={() => updateQty(dish.id, -1)} className="p-0.5"><Minus className="w-3.5 h-3.5" /></button>
                      <span>{bagItem.qty}</span>
                      <button onClick={() => updateQty(dish.id, 1)} className="p-0.5"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToBag(dish)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/30 text-xs font-bold flex items-center gap-1 transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Order Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40 max-w-md mx-auto">
          <div className="bg-gradient-to-r from-emerald-950 to-amber-950 border border-amber-400/40 rounded-2xl p-4 shadow-2xl flex items-center justify-between backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-300 block font-medium">{totalItems} {totalItems === 1 ? 'item' : 'items'} added</span>
                <span className="font-luxury text-lg font-bold text-amber-300">₹{totalPrice}</span>
              </div>
            </div>

            <button
              onClick={() => setIsBagOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
            >
              View Order List
            </button>
          </div>
        </div>
      )}

      {/* Order Bag Drawer Modal */}
      {isBagOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-[#0e1814] border border-amber-500/30 rounded-t-3xl sm:rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-luxury text-lg font-bold gold-gradient-text">Your Order Summary</h3>
              <button onClick={() => setIsBagOpen(false)} className="text-xs text-slate-400 hover:text-white">Close</button>
            </div>

            <div className="space-y-3">
              {orderBag.map(item => (
                <div key={item.id} className="flex items-center justify-between text-xs py-2 border-b border-white/5">
                  <div>
                    <span className="font-semibold text-slate-200 block">{item.name}</span>
                    <span className="text-slate-400">₹{item.price} x {item.qty}</span>
                  </div>

                  <div className="flex items-center gap-2 bg-white/10 px-2 py-1 rounded-lg">
                    <button onClick={() => updateQty(item.id, -1)} className="p-0.5"><Minus className="w-3 h-3 text-slate-300" /></button>
                    <span className="font-bold text-amber-300">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="p-0.5"><Plus className="w-3 h-3 text-slate-300" /></button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-between items-center text-sm">
              <span className="text-slate-400">Total Payable:</span>
              <span className="font-luxury text-xl font-bold gold-gradient-text">₹{totalPrice}</span>
            </div>

            <button
              onClick={handleSendWaiterWhatsApp}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-700 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
            >
              <Send className="w-4 h-4" />
              Send Order to Waiter via WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
