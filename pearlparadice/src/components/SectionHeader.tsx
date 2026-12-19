import React from 'react';
import Reveal from './Reveal';

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'center' | 'left';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  subtitle,
  dark = false,
  align = 'center',
}) => {
  const alignment =
    align === 'center'
      ? 'text-center mx-auto items-center mb-12 sm:mb-14 md:mb-20'
      : 'text-left items-start mb-8 md:mb-10';

  return (
    <div className={`flex flex-col max-w-2xl ${alignment}`}>
      <Reveal variant="down">
        <span
          className={`text-xs tracking-[0.2em] uppercase font-medium ${
            dark ? 'text-amber-400' : 'text-amber-600'
          }`}
        >
          {label}
        </span>
      </Reveal>
      <Reveal variant="up" delay={120}>
        <h2
          className={`font-serif text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-tight mt-3 sm:mt-4 ${
            dark ? 'text-white' : 'text-zinc-900'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal variant="up" delay={240}>
          <p
            className={`mt-5 text-sm md:text-base leading-relaxed ${
              dark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeader;
