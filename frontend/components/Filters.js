'use client';
import { Filter } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const cuisines = [
  'Indian', 'Chinese', 'Mughlai', 'Seafood', 'Continental',
  'Vegan', 'Italian', 'French', 'American', 'Fusion'
];

export default function Filters({ onFilterChange, initialFilters }) {
  const [filters, setFilters] = useState(initialFilters || {
    cuisine: '',
    minPrice: '',
    maxPrice: '',
    sort: 'rating_desc'
  });

  const handleCuisineToggle = (cuisine) => {
    const newCuisine = filters.cuisine === cuisine ? '' : cuisine;
    const newFilters = { ...filters, cuisine: newCuisine };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSortChange = (e) => {
    const newFilters = { ...filters, sort: e.target.value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    const newFilters = { cuisine: '', minPrice: '', maxPrice: '', sort: 'rating_desc' };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <aside className="w-full lg:w-80 flex flex-col gap-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5" style={{ color: 'var(--primary)' }} />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Filters</h2>
        </div>
        <button
          onClick={resetFilters}
          className="text-xs font-bold hover:underline underline-offset-4"
          style={{ color: 'var(--primary)' }}
        >
          Reset All
        </button>
      </div>

      {/* Sort */}
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Sort By</h3>
        <select
          value={filters.sort}
          onChange={handleSortChange}
          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm outline-none"
        >
          <option value="rating_desc">Highest Rated</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* Cuisine */}
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Cuisine</h3>
        <div className="flex flex-wrap gap-2">
          {cuisines.map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => handleCuisineToggle(cuisine)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-medium transition-all border",
                filters.cuisine === cuisine
                  ? "text-white border-transparent bg-primary"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
              )}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Price Per Plate (₹)</h3>
        <div className="flex items-center gap-3">
          <input
            type="number"
            name="minPrice"
            placeholder="Min"
            value={filters.minPrice}
            onChange={handlePriceChange}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm outline-none"
          />
          <span className="text-slate-400">—</span>
          <input
            type="number"
            name="maxPrice"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={handlePriceChange}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm outline-none"
          />
        </div>
      </div>
    </aside>
  );
}
