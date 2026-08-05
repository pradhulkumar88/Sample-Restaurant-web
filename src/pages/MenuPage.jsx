import React, { useState, useMemo } from 'react';
import { CategoryNav } from '../components/menu/CategoryNav';
import { MenuControls } from '../components/menu/MenuControls';
import { FoodCard } from '../components/menu/FoodCard';
import { menuDishes } from '../data/menuData';
import { Utensils, Flame, Sparkles } from 'lucide-react';
import { StickerBadge } from '../components/common/StickerBadge';

export const MenuPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('all'); // 'all' | 'veg' | 'nonveg'
  const [chefSpecialOnly, setChefSpecialOnly] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');

  const filteredDishes = useMemo(() => {
    return menuDishes.filter((dish) => {
      // Category filter
      if (selectedCategory !== 'all' && dish.category !== selectedCategory) {
        return false;
      }

      // Dietary filter
      if (dietaryFilter === 'veg' && !dish.isVeg) return false;
      if (dietaryFilter === 'nonveg' && dish.isVeg) return false;

      // Chef special filter
      if (chefSpecialOnly && !dish.isChefSpecial) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = dish.name.toLowerCase().includes(q);
        const matchDesc = dish.description.toLowerCase().includes(q);
        const matchCat = dish.category.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchCat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popular') return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      return 0; // recommended
    });
  }, [selectedCategory, searchQuery, dietaryFilter, chefSpecialOnly, sortBy]);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#102A22] border border-[#C9A86A]/40 text-[#C9A86A] text-xs font-medium">
          <Utensils className="w-3.5 h-3.5 text-[#C9A86A]" />
          Digital Dining Menu
        </div>
        <h1 className="font-display text-4xl sm:text-5xl gold-gradient-text relative inline-block">
          Explore Our Culinary Creations
          <StickerBadge text="Full Menu" rotate={-7} className="absolute -top-5 -right-4 sm:-right-14 hidden sm:inline-flex" />
        </h1>
        <p className="text-xs text-[#F8F4EC]/80">
          Handcrafted biryanis, tandoori kebabs, authentic Indo-Chinese, and fresh fruit smoothies.
        </p>
      </div>

      {/* Sticky Category Scroll Bar */}
      <CategoryNav
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Interactive Controls & Filters */}
      <MenuControls
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        dietaryFilter={dietaryFilter}
        setDietaryFilter={setDietaryFilter}
        chefSpecialOnly={chefSpecialOnly}
        setChefSpecialOnly={setChefSpecialOnly}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Result Count Indicator */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Showing <strong className="text-amber-400 font-mono">{filteredDishes.length}</strong> items</span>
        {(searchQuery || dietaryFilter !== 'all' || chefSpecialOnly) && (
          <button
            onClick={() => {
              setSearchQuery('');
              setDietaryFilter('all');
              setChefSpecialOnly(false);
              setSelectedCategory('all');
            }}
            className="text-emerald-400 hover:underline"
          >
            Reset All Filters
          </button>
        )}
      </div>

      {/* Dishes Grid */}
      {filteredDishes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDishes.map(dish => (
            <FoodCard key={dish.id} dish={dish} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 space-y-3">
          <Flame className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="font-luxury text-lg font-bold text-slate-300">No dishes match your active filter</h3>
          <p className="text-xs text-slate-500">Try searching for something else or clearing filters.</p>
        </div>
      )}
    </div>
  );
};
