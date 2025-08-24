# Dashboard View

A modern Vue 3 dashboard application built with TypeScript and Tailwind CSS, featuring a clean component architecture and reusable UI components.

## Features

- 🎨 **Tailwind CSS** - Modern utility-first CSS framework
- 🧩 **Component Architecture** - Well-organized, reusable components
- 📱 **Responsive Design** - Mobile-first approach
- 🎯 **TypeScript** - Full type safety
- ⚡ **Vue 3 Composition API** - Modern Vue patterns
- 🚀 **Vite** - Fast development and build tooling

## Project Structure

```
src/
├── components/
│   ├── ui/                    # Reusable UI components
│   │   ├── buttons/          # Button components
│   │   ├── forms/            # Form components
│   │   ├── layout/           # Layout components
│   │   ├── feedback/         # Toast, alerts, etc.
│   │   └── index.ts          # Component exports
│   ├── layout/               # Layout components
│   └── products/             # Product-specific components
├── views/                     # Page components
├── services/                  # API and business logic
├── types/                     # TypeScript type definitions
└── assets/                    # Global styles and assets
```

## UI Components

### Buttons
- `BaseButton` - Versatile button with variants (primary, secondary, success, danger, outline)
- Supports different sizes (small, medium, large)
- Loading states and disabled states

### Layout
- `BaseCard` - Flexible card component with header, content, and footer slots
- Configurable padding and hover effects

### Feedback
- `Toast` - Notification system with different types (success, error, warning, info)
- Auto-dismiss functionality
- Smooth animations

### Forms
- `input` - Global input styling with focus states
- `badge` - Status indicators with color variants

## Design System

### Colors
- **Primary**: Blue scale (50-900)
- **Secondary**: Gray scale (50-900)
- **Success**: Green scale (50-900)
- **Danger**: Red scale (50-900)
- **Warning**: Yellow scale (50-900)

### Spacing
- Consistent spacing scale using Tailwind's spacing system
- Responsive breakpoints: sm, md, lg, xl

### Typography
- System font stack for optimal readability
- Consistent heading hierarchy
- Proper line heights and spacing

### Shadows
- `shadow-soft` - Subtle shadows for cards
- `shadow-medium` - Medium shadows for elevated elements
- `shadow-strong` - Strong shadows for modals and overlays

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Development

### Adding New Components
1. Create the component in the appropriate `ui/` subdirectory
2. Export it from `src/components/ui/index.ts`
3. Use the component with `import { ComponentName } from '@/components/ui'`

### Styling Guidelines
- Use Tailwind utility classes for styling
- Leverage the design system colors and spacing
- Use the predefined component classes (`.btn`, `.card`, `.input`, etc.)
- Keep components focused and single-purpose

### Responsive Design
- Mobile-first approach
- Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:)
- Test on different screen sizes

## Technologies

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **Vue Router** - Client-side routing
- **Axios** - HTTP client

## License

MIT
