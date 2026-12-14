'use client';

import { SearchBar } from '@features/booking';
import { Hero } from '@features/hero';

export function HomeHero() {
  return <Hero renderSearch={(ready) => <SearchBar ready={ready} />} />;
}
