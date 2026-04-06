'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import CatererCard from '@/components/CatererCard';
import Filters from '@/components/Filters';
import { Search as SearchIcon, MapPin, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [caterers, setCaterers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  
  const [filters, setFilters] = useState({
    cuisine: searchParams.get('cuisine') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || 'rating_desc'
  });

  const fetchCaterers = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        search,
        ...filters
      }).toString();
      
      const res = await fetch(`http://localhost:5000/api/caterers?${query}`);
      const json = await res.json();
      if (json.success) {
        setCaterers(json.data);
      }
    } catch (error) {
      console.error('Failed to fetch caterers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaterers();
    // Update URL with filters
    const query = new URLSearchParams({
      search,
      ...filters
    }).toString();
    router.replace(`/search?${query}`, { scroll: false });
  }, [search, filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const clearSearch = () => {
    setSearch('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Search Header */}
      <div className="flex flex-col gap-8 mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
          Find Your Perfect <span className="text-primary">Catering</span>
        </h1>
        
        <div className="flex flex-col sm:flex-row items-stretch gap-4 p-2 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800">
          <div className="flex-1 flex items-center gap-3 px-4 py-3">
            <SearchIcon className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, cuisine, or specialty..."
              className="bg-transparent border-none outline-none w-full text-slate-900 dark:text-white placeholder:text-slate-400 font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button 
                onClick={clearSearch}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Sidebar Filters */}
        <Filters onFilterChange={handleFilterChange} initialFilters={filters} />

        {/* Results List */}
        <div className="flex-1 w-full">
          <div className="flex items-baseline justify-between mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
             <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {loading ? 'Searching...' : `${caterers.length} Caterers Found`}
             </h2>
          </div>

          {loading ? (
             <div className="flex flex-col items-center justify-center py-32 gap-4 text-slate-400">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
                <p className="font-medium animate-pulse">Finding the best matches for you...</p>
             </div>
          ) : caterers.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mb-6 text-slate-400">
                <SearchIcon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No results found</h3>
              <p className="text-slate-500 max-w-sm">
                Try adjusting your filters or search query to find more catering services.
              </p>
              <button 
                onClick={() => {setSearch(''); setFilters({cuisine: '', minPrice: '', maxPrice: '', sort: 'rating_desc'})}}
                className="mt-8 px-6 py-2 bg-primary text-white rounded-full font-bold hover:opacity-90 transition-opacity"
              >
                Clear All Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {caterers.map((caterer) => (
                  <CatererCard key={caterer.id || caterer._id} caterer={caterer} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
       <div className="flex items-center justify-center py-32">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
       </div>
    }>
      <SearchResults />
    </Suspense>
  );
}
