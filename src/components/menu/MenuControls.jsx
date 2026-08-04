import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, Award, Check } from 'lucide-react';

export const MenuControls = ({
  searchQuery,
  setSearchQuery,
  dietaryFilter,
  setDietaryFilter,
  chefSpecialOnly,
  setChefSpecialOnly,
  sortBy,
  setSortBy
}) => {
  return (
    <div className="bg-[#102A22]/50 border border-[#C9A86A]/20 p-4 rounded-2xl mb-6 backdrop-blur-xl space-y-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#C9A86A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Biryani, Tandoori, Drinks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#071310] border border-white/10 text-[#F8F4EC] placeholder-slate-500 text-xs focus:outline-none focus:border-[#C9A86A] transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filters Group */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          {/* Dietary Pill Switches */}
          <div className="flex items-center bg-[#071310] p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setDietaryFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                dietaryFilter === 'all' ? 'bg-[#C9A86A] text-[#071310] font-bold shadow-sm' : 'text-[#F8F4EC]/70 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setDietaryFilter('veg')}
              className={`px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-all ${
                dietaryFilter === 'veg' ? 'bg-emerald-700 text-white font-bold shadow-sm' : 'text-[#F8F4EC]/70 hover:text-emerald-400'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Veg
            </button>
            <button
              onClick={() => setDietaryFilter('nonveg')}
              className={`px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-all ${
                dietaryFilter === 'nonveg' ? 'bg-rose-700 text-white font-bold shadow-sm' : 'text-[#F8F4EC]/70 hover:text-rose-400'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              Non-Veg
            </button>
          </div>

          {/* Chef Special Toggle Button */}
          <button
            onClick={() => setChefSpecialOnly(!chefSpecialOnly)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 border transition-all ${
              chefSpecialOnly
                ? 'bg-[#102A22] border-[#C9A86A] text-[#C9A86A]'
                : 'bg-[#071310] border-white/10 text-[#F8F4EC]/80 hover:border-[#C9A86A]/40'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-[#C9A86A]" />
            Chef's Pick
            {chefSpecialOnly && <Check className="w-3.5 h-3.5 text-[#C9A86A] ml-1" />}
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1 bg-[#071310] px-3 py-1.5 rounded-xl border border-white/10 text-xs text-[#F8F4EC]/80">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#C9A86A] shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs text-[#F8F4EC] focus:outline-none cursor-pointer py-1"
            >
              <option value="recommended" className="bg-[#071310] text-[#F8F4EC]">Recommended</option>
              <option value="price-low" className="bg-[#071310] text-[#F8F4EC]">Price: Low to High</option>
              <option value="price-high" className="bg-[#071310] text-[#F8F4EC]">Price: High to Low</option>
              <option value="rating" className="bg-[#071310] text-[#F8F4EC]">Highest Rated</option>
              <option value="popular" className="bg-[#071310] text-[#F8F4EC]">Most Popular</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
