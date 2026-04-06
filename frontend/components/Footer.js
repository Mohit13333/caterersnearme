import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-20 px-6 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Branding */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
              C
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-white">
              Cater<span className="text-primary">Ease</span>
            </span>
          </Link>

          <p className="text-sm leading-relaxed max-w-xs text-slate-400">
            Making your special events unforgettable with premium catering services curated just for you.
          </p>
        </div>

        {/* Only Required Links */}
        <div>
          <h4 className="text-white font-semibold mb-6">Explore</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li>
              <Link href="/search" className="hover:text-primary transition-colors">
                Find Caterers
              </Link>
            </li>
            <li>
              <Link href="/post-caterers" className="hover:text-primary transition-colors">
                Post Caterers
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} CaterEase Inc. All rights reserved.
      </div>
    </footer>
  );
}