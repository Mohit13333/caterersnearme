'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, MapPin, ArrowLeft, Utensils, Users, Info, Calendar, ChevronRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

export default function CatererDetailPage() {
  const params = useParams();
  const id = params.id;
  const router = useRouter();
  
  const [caterer, setCaterer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingForm, setBookingForm] = useState({
    date: '',
    guests: 50,
    message: ''
  });

  useEffect(() => {
    const fetchCaterer = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/caterers/${id}`);
        const json = await res.json();
        if (json.success) {
          setCaterer(json.data);
        } else {
          toast.error('Caterer not found');
          router.push('/search');
        }
      } catch (error) {
        console.error('Failed to fetch caterer:', error);
        toast.error('Failed to load caterer details');
      } finally {
        setLoading(false);
      }
    };

    fetchCaterer();
  }, [id]);

  const handleBooking = (e) => {
    e.preventDefault();
    toast.success(`Booking request sent to ${caterer.name}!`);
    setBookingForm({ date: '', guests: 50, message: '' });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-500 font-medium animate-pulse">Loading chef's details...</p>
      </div>
    );
  }

  if (!caterer) return null;

  return (
    <div className="pb-24">
      {/* Hero Header */}
      <section className="relative h-[60vh] w-full mt-[-64px]">
        <img
          src={caterer.image || 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491980/download_1_eabbw8.jpg'}
          alt={caterer.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 pb-12 flex flex-col gap-6">
          <Link href="/search" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors w-fit mb-4 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-bold">Back to results</span>
          </Link>
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                {caterer.isFeatured && (
                  <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                    Featured
                  </span>
                )}
                {caterer.cuisines?.map((c, i) => (
                  <span key={i} className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-xs font-bold rounded-full">
                    {c}
                  </span>
                ))}
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">{caterer.name}</h1>

              <div className="flex items-center gap-6 text-white/80">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">{caterer.rating || 'N/A'} / 5.0</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span className="font-medium">{caterer.location || 'Unknown'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 flex flex-col gap-12">

          {/* About */}
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Info className="w-6 h-6 text-primary" />
              About the Service
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {caterer.description ?? "No description available."}
            </p>
          </div>

          {/* Cuisine */}
          <div className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
            <Utensils className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-xl font-bold mb-4">Cuisine Specialities</h3>

            <div className="flex flex-wrap gap-2">
              {caterer.cuisines?.map((c, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-xl text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  {c}
                </div>
              ))}
            </div>
          </div>

          {/* Pricing (cleaned) */}
          <div className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800">
            <Users className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-xl font-bold mb-4">Capacity & Pricing</h3>

            <div className="flex justify-between items-center py-2">
              <span className="text-slate-500 font-medium">Price per Plate</span>
              <span className="text-primary font-bold text-xl">₹{caterer.pricePerPlate || 'N/A'}</span>
            </div>
          </div>

        </div>

        {/* Booking Form (unchanged UI) */}
        <aside className="relative lg:h-fit lg:sticky lg:top-24">
          <motion.div className="glass p-8 rounded-[2rem] border shadow-2xl">
            <h3 className="text-2xl font-bold mb-8">Request Booking</h3>
            
            <form onSubmit={handleBooking} className="flex flex-col gap-6">
              <input
                type="date"
                required
                className="border px-4 py-3 rounded-xl"
                value={bookingForm.date}
                onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
              />

              <input
                type="number"
                min="10"
                className="border px-4 py-3 rounded-xl"
                value={bookingForm.guests}
                onChange={(e) => setBookingForm({ ...bookingForm, guests: e.target.value })}
              />

              <textarea
                rows="3"
                className="border px-4 py-3 rounded-xl"
                value={bookingForm.message}
                onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
              />

              <button type="submit" className="bg-primary text-white py-4 rounded-xl flex justify-center items-center gap-2">
                Send Request
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </aside>
      </section>
    </div>
  );
}