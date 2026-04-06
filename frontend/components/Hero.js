'use client';
import { Search, Calendar, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/search?search=${encodeURIComponent(search)}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-slate-50 dark:bg-slate-950 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[60%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[60%] bg-primary/10 blur-[120px] rounded-full animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 dark:bg-primary/20 text-primary border border-primary/20 rounded-full w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-bold tracking-wider uppercase">Trusted by 5000+ Hosts</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-slate-900 dark:text-white">
            Elevate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/80">Dining Experience</span>
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Find and book the finest catering services for your weddings, corporate events, and private parties. Premium taste, professionally delivered.
          </p>

          <form onSubmit={handleSearch} className="group relative mt-4 max-w-2xl">
            <div className="flex flex-col sm:flex-row items-stretch gap-2 p-1.5 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 focus-within:border-primary/40 transition-all duration-300">
              <div className="flex-1 flex items-center gap-3 px-4 py-3">
                <Search className="w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  className="bg-transparent border-none outline-none w-full text-slate-900 dark:text-white placeholder:text-slate-400 font-medium"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:opacity-90 active:scale-95 transition-all"
              >
                Search
              </button>
            </div>
          </form>

          <div className="flex items-center gap-6 mt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-950 bg-slate-200 overflow-hidden ring-1 ring-slate-100/50">
                  <img src={`https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491981/imagew_nzrzwq.avif`} alt="User avatar" className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-950 bg-primary flex items-center justify-center text-[10px] font-bold text-white">
                5k+
              </div>
            </div>
            <p className="text-sm text-slate-500 font-medium">Joined by thousands of happy event hosts</p>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, ease: 'easeOut' }}
           className="relative hidden lg:block"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491980/download_1_eabbw8.jpg"
              alt="Catering Service"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl shadow-xl border border-white/20 max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white">Professional <br />Staffing</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -right-6 glass p-6 rounded-2xl shadow-xl border border-white/20 max-w-[200px]"
          >
             <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white">Seamless <br />Booking</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
