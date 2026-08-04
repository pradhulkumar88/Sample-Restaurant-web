import React from 'react';
import { Star, Flame, Award, Heart, PlusCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const FoodCard = ({ dish, onAddToOrder }) => {
  const { showToast } = useToast();

  const handleOrder = () => {
    if (onAddToOrder) {
      onAddToOrder(dish);
    }
    showToast(`Added "${dish.name}" to your order list!`, 'success');
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 border border-white/10 relative">
      {/* Top Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1814] via-transparent to-black/40" />

        {/* Veg / Non-Veg Badge */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
          <span
            className={`w-6 h-6 rounded-md bg-[#071310]/85 backdrop-blur-md border flex items-center justify-center p-1 ${
              dish.isVeg ? 'border-emerald-600' : 'border-rose-600'
            }`}
            title={dish.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                dish.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
            />
          </span>

          {dish.isPopular && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#C9A86A] text-[#071310] font-bold text-[10px] uppercase tracking-wider shadow-md flex items-center gap-1">
              <Flame className="w-3 h-3 fill-[#071310]" />
              Popular
            </span>
          )}

          {dish.isChefSpecial && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#102A22] text-[#C9A86A] border border-[#C9A86A]/40 font-bold text-[10px] uppercase tracking-wider shadow-md flex items-center gap-1">
              <Award className="w-3 h-3 text-[#C9A86A]" />
              Chef Special
            </span>
          )}
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 z-10 px-2.5 py-0.5 rounded-full bg-[#071310]/85 border border-[#C9A86A]/30 text-[#C9A86A] font-bold text-xs flex items-center gap-1 backdrop-blur-md">
          <Star className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
          {dish.rating}
        </div>

        {/* Price tag */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className="font-serif text-2xl font-bold gold-gradient-text drop-shadow-md">
            ₹{dish.price}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#F8F4EC] group-hover:text-[#C9A86A] transition-colors leading-snug">
              {dish.name}
            </h4>
          </div>

          <p className="text-xs text-[#F8F4EC]/70 line-clamp-2 leading-relaxed">
            {dish.description}
          </p>
        </div>

        {/* Footer Meta & Order Action */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          {/* Spice level indicator */}
          <div className="flex items-center gap-1" title={`Spice Level: ${dish.spiceLevel}/3`}>
            <span className="text-[10px] text-[#F8F4EC]/60 mr-1">Spice:</span>
            {dish.spiceLevel === 0 ? (
              <span className="text-[10px] text-[#C9A86A] font-medium">Mild</span>
            ) : (
              Array.from({ length: 3 }).map((_, i) => (
                <Flame
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < dish.spiceLevel ? 'text-amber-500 fill-amber-500' : 'text-slate-700'
                  }`}
                />
              ))
            )}
          </div>

          <button
            onClick={handleOrder}
            className="px-3.5 py-1.5 rounded-xl bg-[#C9A86A]/10 hover:bg-[#C9A86A] text-[#C9A86A] hover:text-[#071310] font-bold text-xs border border-[#C9A86A]/30 flex items-center gap-1.5 transition-all duration-300 active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
};
