import React from 'react';
import { menuCategories } from '../../data/menuData';

export const CategoryNav = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="sticky top-[60px] z-30 bg-[#071310]/90 backdrop-blur-xl border-y border-[#C9A86A]/20 py-3 mb-8 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar flex items-center gap-2">
        {menuCategories.map((cat) => {
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 border ${
                isActive
                  ? 'bg-[#C9A86A]/20 text-[#F8F4EC] border-[#C9A86A] font-semibold shadow-md'
                  : 'bg-[#102A22]/60 text-[#F8F4EC]/75 border-white/10 hover:border-[#C9A86A]/40 hover:text-white'
              }`}
            >
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
