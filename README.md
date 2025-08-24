# Dashboard View

A modern Vue 3 dashboard application built with TypeScript and Tailwind CSS.

## Features

- 🧩 Component Architecture - Reusable UI components
- 📱 Responsive Design - Mobile-first approach
- 🎯 TypeScript - Full type safety
- ⚡ Vue 3 Composition API - Modern Vue patterns
- 🚀 Vite - Fast development and build tooling

## Project Structure

```
src/
├── components/ui/          # Reusable UI components
├── components/layout/      # Layout components
├── components/products/    # Product components
├── views/                 # Page components
├── services/              # API and business logic
├── types/                 # TypeScript definitions
└── assets/                # Global styles
```

## UI Components

- **BaseButton** - Button with variants (primary, secondary, success, danger, outline)
- **BaseCard** - Card component with header, content, and footer slots
- **Toast** - Notification system with auto-dismiss
- **FormLabel** - Form label component
- **BaseModal** - Modal dialog component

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

- Use Tailwind utility classes for styling
- Create components in appropriate `ui/` subdirectories
- Export from `src/components/ui/index.ts`
- Follow mobile-first responsive design

## Tech Stack

- Vue 3 + TypeScript
- Tailwind CSS
- Vite
- Vue Router
- Axios

## License

MIT
