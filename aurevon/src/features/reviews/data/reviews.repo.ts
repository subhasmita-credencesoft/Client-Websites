export interface FeedbackTheme {
  title: string;
  text: string;
}

export interface PlatformCard {
  name: string;
  score: string;
  text: string;
  href: string;
}

export const FEEDBACK_THEMES: FeedbackTheme[] = [
  { title: 'Location', text: 'On AIIMS Road in Patrapada, near the Biju Patnaik State Police Academy.' },
  { title: 'Comfort', text: 'Air-conditioned rooms with Wi-Fi and TV.' },
  { title: 'Easy booking', text: 'Book direct by phone or WhatsApp. Tell us your dates and we will confirm the rate.' },
];
