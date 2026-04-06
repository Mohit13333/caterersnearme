'use client';
import Link from 'next/link';
import { Star, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CatererCard({ caterer }) {
  const { id, name, location, rating, pricePerPlate, cuisines, image, description } = caterer;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="premium-card group"
    >
      <div className="relative h-64 w-full">
        <img
          src={image || 'https://res.cloudinary.com/mohitsingh8954/image/upload/v1775491981/imagew_nzrzwq.avif'}
          alt={name}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm dark:bg-black/90 px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold text-slate-900 dark:text-white">{rating}</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white line-clamp-1">{name}</h3>
          <span className="text-primary font-bold text-lg">₹{pricePerPlate}<span className="text-xs text-slate-500 font-medium">/plate</span></span>
        </div>

        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm mb-4">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {cuisines.slice(0, 3).map((cuisine, index) => (
            <span key={index} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-medium text-slate-600 dark:text-slate-300">
              {cuisine}
            </span>
          ))}
          {cuisines.length > 3 && (
            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-medium text-slate-600 dark:text-slate-300">
              +{cuisines.length - 3}
            </span>
          )}
        </div>

        <Link
          href={`/caterer/${id}`}
          className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-slate-50 text-white dark:text-slate-900 py-3 rounded-xl font-bold text-sm hover:opacity-90 transition-all hover:gap-3"
        >
          View Details
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}
