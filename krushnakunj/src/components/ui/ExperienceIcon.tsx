const EXPERIENCE_ICON_PATHS: Record<string, string> = {
  rain: "M10 22a9 9 0 0 1 2-18 11 11 0 0 1 21 3 8 8 0 0 1-1 15H10M14 29l-3 8M24 29l-3 8M34 29l-3 8",
  fire: "M22 4c2 9 11 12 11 22a11 11 0 0 1-22 0c0-5 3-8 5-10 0 4 2 6 4 6 3-6-1-11 2-18M6 40h32",
  food: "M6 28h32a16 16 0 0 0-32 0M3 34h38M22 12V7M18 7h8",
  fish: "M4 22c8-14 24-14 30 0-6 14-22 14-30 0M34 22l8-9v18l-8-9M13 19h.1",
  cricket: "M8 40l5-5M11 33l18-27 8 6-20 25-6-4M35 31a5 5 0 1 0 .1 0",
  garden: "M22 42V22M22 24C10 24 6 16 8 6c10 0 14 8 14 18M22 30c10 0 16-6 15-16-10 0-15 6-15 16M10 42h24",
};

interface ExperienceIconProps {
  name: string;
}

export default function ExperienceIcon({ name }: ExperienceIconProps) {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={EXPERIENCE_ICON_PATHS[name]} />
    </svg>
  );
}
