# Gold Pearl Resort - Complete Setup Guide

## 📋 Prerequisites

- **Node.js**: 18.17 or later ([Download](https://nodejs.org/))
- **npm**: 9+ or **yarn**: 3+ (comes with Node.js)
- **Git**: For version control ([Download](https://git-scm.com/))
- **Code Editor**: VS Code recommended ([Download](https://code.visualstudio.com/))

## 🚀 Quick Start (5 minutes)

### Step 1: Extract and Navigate
```bash
cd gold-pearl-resort
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
```
http://localhost:3000
```

## 📁 Project Structure Overview

```
src/
├── components/          # React components (Navbar, Hero, etc.)
├── pages/              # Next.js pages (index.tsx, _app.tsx, etc.)
├── store/              # Redux configuration and slices
├── styles/             # SCSS stylesheets
│   ├── globals.scss    # Global styles
│   ├── variables.scss  # Color, typography, spacing, etc.
│   └── components/     # Component-specific styles (*.module.scss)
├── types/              # TypeScript interfaces
├── utils/              # Helper functions and constants
└── hooks/              # Custom React hooks
```

## 🎨 Customization Guide

### 1. Update Brand Colors

Edit `src/styles/variables.scss`:

```scss
// Change primary accent color
$amber-400: #fbbf24;  // Change this hex value
$amber-600: #d97706;  // And this

// Change text color
$zinc-900: #18181b;   // Dark text
```

### 2. Change Fonts

Edit `src/styles/globals.scss`:

```scss
// Replace font URLs
@import url('https://fonts.googleapis.com/css2?family=YOUR_FONT_HERE&display=swap');

// Update font family variables
$font-serif: 'Your Display Font', serif;
$font-sans: 'Your Body Font', sans-serif;
```

### 3. Update Contact Information

Edit `src/utils/constants.ts`:

```typescript
export const CONTACT_INFO = {
  location: 'Your Address',
  email: 'your-email@example.com',
  phone: '+1 (XXX) XXX-XXXX',
  // ... more fields
};
```

### 4. Add/Edit Room Types

Edit `src/utils/constants.ts` - `ROOMS` array:

```typescript
export const ROOMS: Room[] = [
  {
    id: 'unique-id',
    name: 'Room Name',
    sqm: 50,
    bedType: 'King Bed',
    price: 99999,
    description: 'Room description',
    image: 'https://image-url.com/image.jpg',
    features: ['Feature 1', 'Feature 2'],
    badge: 'Most Popular',
  },
  // Add more rooms...
];
```

## 🔗 Adding New Pages

### Create a New Page

1. Create file: `src/pages/about.tsx`

```typescript
import React from 'react';
import Head from 'next/head';

const About: React.FC = () => {
  return (
    <>
      <Head>
        <title>About Gold Pearl Resort</title>
      </Head>
      
      <main>
        {/* Your content here */}
      </main>
    </>
  );
};

export default About;
```

2. Access at: `http://localhost:3000/about`

## 🎯 Adding New Components

### Create a Component

1. Create file: `src/components/MyComponent.tsx`

```typescript
import React from 'react';
import styles from '@/styles/components/MyComponent.module.scss';

interface MyComponentProps {
  title: string;
}

const MyComponent: React.FC<MyComponentProps> = ({ title }) => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
};

export default MyComponent;
```

2. Create styles: `src/styles/components/MyComponent.module.scss`

```scss
@import '../variables.scss';

.container {
  padding: $spacing-8;
  background-color: $white;
  border: 1px solid $zinc-200;
}

.title {
  font-size: $fs-2xl;
  color: $zinc-900;
}
```

3. Import in page:

```typescript
import MyComponent from '@/components/MyComponent';

export default function Page() {
  return <MyComponent title="Hello" />;
}
```

## 📱 Making Components Responsive

Use SCSS mixins:

```scss
@import '@/styles/variables.scss';

.container {
  display: flex;
  flex-direction: column;
  padding: $spacing-4;

  // Tablet and up
  @include responsive('md') {
    flex-direction: row;
    padding: $spacing-8;
  }

  // Desktop and up
  @include responsive('lg') {
    padding: $spacing-12;
  }
}
```

## 🔄 State Management with Redux

### Accessing State

```typescript
import { useAppSelector } from '@/hooks';

const MyComponent = () => {
  const isOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  
  return <div>{isOpen ? 'Open' : 'Closed'}</div>;
};
```

### Dispatching Actions

```typescript
import { useAppDispatch } from '@/hooks';
import { toggleMobileMenu } from '@/store/uiSlice';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  
  return (
    <button onClick={() => dispatch(toggleMobileMenu())}>
      Toggle Menu
    </button>
  );
};
```

### Adding New State

1. Edit `src/types/index.ts`:
```typescript
export interface UIState {
  // ... existing fields
  newField: boolean;
}
```

2. Edit `src/store/uiSlice.ts`:
```typescript
const initialState: UIState = {
  // ... existing state
  newField: false,
};

reducers: {
  setNewField: (state, action: PayloadAction<boolean>) => {
    state.newField = action.payload;
  },
}
```

## 🚢 Building for Production

### Build the Project
```bash
npm run build
```

### Test Production Build Locally
```bash
npm run build
npm start
```

### View Build Stats
```bash
npm run build -- --analyze
```

## 📦 Deployment Options

### Option 1: Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify

1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next`

### Option 3: Docker

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t gold-pearl-resort .
docker run -p 3000:3000 gold-pearl-resort
```

### Option 4: Traditional Hosting (Hosting Company)

1. Build project: `npm run build`
2. Upload to server:
   - `.next` directory
   - `node_modules` directory
   - `package.json`
   - Other static files

3. Run on server:
```bash
npm install --production
npm start
```

## 🧪 Development Best Practices

### TypeScript Checking
```bash
npm run type-check
```

### Code Quality
```bash
npm run lint
```

### Before Committing
```bash
npm run type-check
npm run lint
npm run build
```

## 🐛 Troubleshooting

### Port 3000 Already in Use

```bash
# macOS/Linux
kill -9 $(lsof -t -i :3000)

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependency Issues

```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

1. Clear Next.js cache:
```bash
rm -rf .next
```

2. Check TypeScript:
```bash
npm run type-check
```

3. Review error messages carefully - they usually indicate the problem

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [SCSS Documentation](https://sass-lang.com/documentation)

## 💡 Tips & Tricks

### Responsive Design Testing
```bash
# Chrome DevTools
F12 → Toggle Device Toolbar (Ctrl+Shift+M)
```

### Performance Profiling
```bash
# Next.js Analytics
npm run dev -- --debug
```

### Hot Module Replacement
Changes are automatically reloaded during development. No need to restart!

## 🤝 Getting Help

1. Check the README.md file
2. Review TypeScript errors
3. Check browser console for errors
4. Consult Next.js documentation
5. Contact support team

## 🎉 You're Ready!

Your Gold Pearl Resort website is now set up and ready for development. Happy coding!

---

**Version**: 1.0.0  
**Last Updated**: January 2024
