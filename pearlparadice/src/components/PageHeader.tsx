import React from 'react';
import Link from 'next/link';
import Reveal from './Reveal';

interface PageHeaderProps {
  label: string;
  title: string;
  image?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  label,
  title,
  image = '/homehero1.jpg',
}) => {
  return (
    <section className="relative overflow-hidden bg-zinc-950 pt-28 pb-12 sm:pt-36 sm:pb-16 md:pt-44 md:pb-20">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-700"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/35 to-zinc-950/20"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <Reveal variant="fade" delay={100}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-y-1 text-xs uppercase tracking-[0.2em] text-zinc-300 mb-4 sm:mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="mx-2.5 sm:mx-3 text-zinc-500" aria-hidden="true">
              /
            </span>
            <span className="text-amber-400">{label}</span>
          </nav>
        </Reveal>
        <Reveal variant="up" delay={220}>
          <h1 className="font-serif text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.15] text-white">
            {title}
          </h1>
        </Reveal>
        <Reveal variant="up" delay={380}>
          <p className="h-px w-16 bg-amber-500 mt-6 sm:mt-8" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
};

export default PageHeader;
