# Gold Pearl Resort - Luxury Hotel Website

A modern, production-ready Next.js/TypeScript website for Gold Pearl Resort, featuring luxury accommodation, dining, and spa facilities in Oyugis, Kenya.

## 🎯 Features

- **Modern Tech Stack**: Next.js 14, TypeScript, SCSS, Redux Toolkit
- **Responsive Design**: Mobile-first approach with comprehensive responsive breakpoints
- **State Management**: Redux Toolkit for predictable state management
- **Type Safety**: Full TypeScript implementation with strict mode
- **Performance Optimized**: Image optimization, code splitting, lazy loading
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation
- **SEO Ready**: Meta tags, structured data, sitemap support
- **Component Architecture**: Modular, reusable components

## 📋 Project Structure

```
gold-pearl-resort/
├── public/
│   └── assets/          # Static assets and images
├── src/
│   ├── components/      # Reusable React components
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Next.js pages
│   ├── store/          # Redux configuration and slices
│   ├── styles/         # Global and component SCSS files
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Utility functions and constants
├── .gitignore
├── next.config.js      # Next.js configuration
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gold-pearl-resort
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open browser**
   Navigate to `http://localhost:3000`

## 📦 Available Scripts

```bash
# Development
npm run dev           # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Quality
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types
```

## 🏗️ Architecture

### Redux Store Structure

```typescript
{
  ui: {
    isNavbarScrolled: boolean
    isMobileMenuOpen: boolean
    isBookingModalOpen: boolean
    isContactModalOpen: boolean
    isChatPanelOpen: boolean
    currentSlide: number
    activeRoomTab: number
    toasts: Toast[]
  }
}
```

### Component Hierarchy

```
App
├── Navbar
│   └── MobileMenu
├── Hero
│   ├── Slideshow
│   ├── BookingWidget
│   └── SlideIndicators
├── About
├── Rooms (Tabbed)
│   └── RoomCard (x3)
├── Amenities
│   └── AmenityCard (x8)
├── Restaurant
├── Gallery
├── Offers
│   └── OfferCard (x3)
├── Contact
└── Footer
```

## 🎨 Design System

### Color Palette

**Neutrals:**
- `$zinc-50` - #fafafa (Background)
- `$zinc-900` - #18181b (Text)
- `$zinc-950` - #09090b (Dark backgrounds)

**Accent:**
- `$amber-400` - #fbbf24 (Primary accent)
- `$amber-600` - #d97706 (Hover state)

### Typography

- **Display**: Playfair Display (serif) - headings
- **Body**: Inter (sans-serif) - body text and UI

### Breakpoints

- Mobile: 0px
- Small: 640px
- Medium: 768px
- Large: 1024px
- XL: 1280px
- 2XL: 1536px

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=https://api.goldpearl.com
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-key-here
```

### Next.js Configuration

Key settings in `next.config.js`:

- Image optimization with allowed domains
- SCSS compilation with variables injection
- React strict mode enabled
- SWC minification

## 📱 Responsive Design

All components are fully responsive:

- **Mobile First**: Start with mobile layout, enhance for larger screens
- **Flexible Grids**: CSS Grid and Flexbox for layouts
- **Fluid Typography**: Responsive font sizes
- **Touch Friendly**: 44px minimum tap targets

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus visible indicators
- Color contrast compliance
- Prefers-reduced-motion support

## 🔒 Security

- Input validation and sanitization
- CSRF protection ready
- Content Security Policy headers
- Secure dependencies management
- No sensitive data in client-side code

## 📈 Performance Optimizations

- Image lazy loading
- Code splitting by route
- CSS minification
- Asset compression
- Caching strategies

## 🧪 Testing

```bash
# Add testing framework (Jest + React Testing Library recommended)
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

## 📚 API Integration

Ready to integrate with backend:

```typescript
// Create api utilities
src/utils/api.ts - API client setup
src/services/ - API service layer
```

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "start"]
```

### Environment-specific builds

```bash
# Production build
npm run build
npm start

# Preview production locally
npm run build
npm start
```

## 📖 Documentation

### Component Example

```typescript
import React from 'react';
import styles from '@/styles/components/Example.module.scss';

interface ExampleProps {
  title: string;
  description?: string;
}

const Example: React.FC<ExampleProps> = ({ title, description }) => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
};

export default Example;
```

### Redux Hook Usage

```typescript
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setActiveRoomTab } from '@/store/uiSlice';

const RoomTabs: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeTab = useAppSelector((state) => state.ui.activeRoomTab);

  return (
    <button onClick={() => dispatch(setActiveRoomTab(1))}>
      Switch Tab
    </button>
  );
};
```

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Ensure type safety: `npm run type-check`
4. Test responsiveness
5. Submit pull request

## 📝 License

Private - Gold Pearl Resort

## 📞 Support

For support, contact: reservations@goldpearl.com

## 🎯 Future Enhancements

- [ ] Complete all sections (About, Amenities, Dining, etc.)
- [ ] Backend API integration
- [ ] Booking system implementation
- [ ] Payment gateway integration
- [ ] Admin dashboard
- [ ] Customer reviews system
- [ ] Multi-language support
- [ ] Analytics integration
- [ ] Email notification system
- [ ] Mobile app version

---

**Built with ❤️ for luxury hospitality**
