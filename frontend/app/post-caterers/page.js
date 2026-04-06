'use client';

import { useState } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const cuisinesList = [
  'Indian', 'Chinese', 'Mughlai', 'Seafood', 'Continental',
  'Vegan', 'Italian', 'French', 'American', 'Fusion'
];

export default function PostCaterer() {
  const [form, setForm] = useState({
    name: '',
    location: '',
    pricePerPlate: '',
    cuisines: [],
    rating: 0, // ⭐ ADDED
    description: '',
    image: '',
    isFeatured: false
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCuisine = (cuisine) => {
    let updated;

    if (form.cuisines.includes(cuisine)) {
      updated = form.cuisines.filter((c) => c !== cuisine);
    } else {
      updated = [...form.cuisines, cuisine];
    }

    setForm({ ...form, cuisines: updated });
  };

  const handleFeatured = () => {
    setForm({ ...form, isFeatured: !form.isFeatured });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ⭐ FRONTEND VALIDATION
    if (form.rating < 1 || form.rating > 5) {
      alert("Please select a rating between 1 and 5");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('https://caterersnearme-7cl8.onrender.com/api/caterers/post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...form,
          pricePerPlate: Number(form.pricePerPlate),
          rating: Number(form.rating)
        })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed');

      alert('Caterer Added Successfully');

      // 🔄 RESET
      setForm({
        name: '',
        location: '',
        pricePerPlate: '',
        cuisines: [],
        rating: 0,
        description: '',
        image: '',
        isFeatured: false
      });

    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-slate-950 py-16 px-6">
      <div className="max-w-3xl mx-auto">

        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Post a Caterer
          </h1>
          <p className="text-slate-400 mt-2">
            List your catering service and reach more customers.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 flex flex-col gap-8"
        >

          {/* NAME */}
          <div className="flex flex-col gap-2">
            <label className="label">Caterer Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="input"
              required
            />
          </div>

          {/* LOCATION */}
          <div className="flex flex-col gap-2">
            <label className="label">Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              className="input"
              required
            />
          </div>

          {/* PRICE */}
          <div className="flex flex-col gap-2">
            <label className="label">Price Per Plate (₹)</label>
            <input
              type="number"
              name="pricePerPlate"
              value={form.pricePerPlate}
              onChange={handleChange}
              className="input"
              required
            />
          </div>

          {/* ⭐ STAR RATING */}
          <div className="flex flex-col gap-2">
            <label className="label">Rating</label>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setForm({ ...form, rating: star })}
                  className="text-3xl transition transform hover:scale-110"
                >
                  {star <= form.rating ? "⭐" : "☆"}
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-400">
              {form.rating} out of 5
            </p>
          </div>

          {/* CUISINES */}
          <div className="flex flex-col gap-3">
            <label className="label">Cuisines</label>

            <div className="flex flex-wrap gap-2">
              {cuisinesList.map((cuisine) => (
                <button
                  type="button"
                  key={cuisine}
                  onClick={() => handleCuisine(cuisine)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm font-medium border transition",
                    form.cuisines.includes(cuisine)
                      ? "text-white bg-primary border-transparent"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                  )}
                >
                  {cuisine}
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-400">
              {form.cuisines.length} selected
            </p>
          </div>

          {/* FEATURED */}
          <div className="flex items-center justify-between">
            <span className="label">Featured Caterer</span>
            <button
              type="button"
              onClick={handleFeatured}
              className={cn(
                "w-12 h-6 rounded-full transition relative",
                form.isFeatured ? "bg-primary" : "bg-slate-300"
              )}
            >
              <div
                className={cn(
                  "w-5 h-5 bg-white rounded-full absolute top-0.5 transition",
                  form.isFeatured ? "left-6" : "left-0.5"
                )}
              />
            </button>
          </div>

          {/* IMAGE */}
          <div className="flex flex-col gap-3">
            <label className="label">Image URL</label>
            <input
              name="image"
              placeholder="https://example.com/image.jpg"
              value={form.image}
              onChange={handleChange}
              className="input"
              required
            />

            {form.image && (
              <img
                src={form.image}
                alt="preview"
                className="w-full h-48 object-cover rounded-xl border"
              />
            )}
          </div>

          {/* DESCRIPTION */}
          <div className="flex flex-col gap-2">
            <label className="label">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              className="input"
              required
            />
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'Posting...' : 'Post Caterer'}
          </button>
        </form>
      </div>

      <style jsx>{`
        .input {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          outline: none;
        }

        .input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 1px var(--primary);
        }

        .label {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #94a3b8;
        }
      `}</style>
    </section>
  );
}