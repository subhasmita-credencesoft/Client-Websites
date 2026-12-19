import React from 'react';
import Link from 'next/link';
import SeoHead from '@/components/SeoHead';

const Custom404: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found | Hotel Pearl Paradise Puri"
        description="The page you requested could not be found. Explore rooms, amenities, or contact Hotel Pearl Paradise in Puri."
        path="/404"
        noindex
      />
      <section className="min-h-[75vh] bg-zinc-950 text-white flex items-center justify-center pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-xl text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-400 font-medium">
            Error 404
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] text-white mt-4">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mt-4 mb-8">
            The page you are looking for may have moved or is no longer available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="w-full sm:w-auto bg-amber-500 text-zinc-950 text-xs uppercase tracking-[0.15em] font-semibold px-8 py-4 hover:bg-amber-400 transition-colors"
            >
              Return Home
            </Link>
            <Link
              href="/rooms"
              className="w-full sm:w-auto border border-zinc-700 text-white text-xs uppercase tracking-[0.15em] font-medium px-8 py-4 hover:border-white transition-colors"
            >
              Explore Rooms
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Custom404;
