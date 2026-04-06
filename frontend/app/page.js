'use client';
import Hero from '@/components/Hero';
import CatererCard from '@/components/CatererCard';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Utensils, Star, ShieldCheck, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [featuredCaterers, setFeaturedCaterers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCaterers = async () => {
      try {
        const res = await fetch('https://caterersnearme-7cl8.onrender.com/api/caterers');
        const json = await res.json();
        if (json.success) {
          // Filter for featured or just take first 3 for the home page
          const featured = json.data.filter(c => c.isFeatured).slice(0, 3);
          setFeaturedCaterers(featured.length > 0 ? featured : json.data.slice(0, 3));
        }
      } catch (error) {
        console.error('Failed to fetch caterers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCaterers();
  }, []);

  const features = [
    {
      icon: <Utensils className="w-6 h-6" />,
      title: 'Curated Excellence',
      description: 'We only partner with the top-rated caterers who meet our strict quality and hygiene standards.'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Verified Reviews',
      description: 'Transparent feedback from real hosts to help you make the best choice for your event.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Secure Booking',
      description: 'Your payments and bookings are protected. We handle the logistics so you can focus on being a host.'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Punctual Delivery',
      description: 'Timed to perfection. Our caterers understand the importance of your schedule.'
    }
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">
      <Hero />

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Featured Caterers</h2>
            <p className="text-slate-500 max-w-lg">Hand-picked premium catering services known for their exceptional taste and service consistency.</p>
          </div>
          <Link
            href="/search"
            className="group flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all underline underline-offset-8"
          >
            Explore All Caterers
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[400px] bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCaterers.map((caterer) => (
              <CatererCard key={caterer.id || caterer._id} caterer={caterer} />
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Why CaterEase?</h2>
            <p className="text-slate-500">We take the stress out of event planning by connecting you with the most reliable catering professionals in the industry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 w-full">
        <div className="relative rounded-[2.5rem] bg-slate-900 overflow-hidden px-8 py-20 text-center flex flex-col items-center gap-8">
          <div className="absolute top-0 left-0 w-full h-full -z-0 opacity-20">
            <div className="absolute top-[-50%] left-[-20%] w-[60%] h-[100%] bg-primary blur-[120px] rounded-full" />
            <div className="absolute bottom-[-50%] right-[-20%] w-[60%] h-[100%] bg-primary/50 blur-[120px] rounded-full" />
          </div>

          <div className="relative z-10 flex flex-col gap-6 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to Host an <br />Unforgettable Event?</h2>
            <p className="text-slate-400 text-lg">Join thousands of successful hosts who trust CaterEase for their most precious moments.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
              <Link
                href="/search"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold hover:scale-105 transition-transform"
              >
                Start Searching
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
