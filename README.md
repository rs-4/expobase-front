# Expobase Front Boilerplate

A modern, high-performance React boilerplate built with TanStack Router, Tailwind CSS, and i18n support. Perfect for launching SaaS landing pages quickly.

![Expobase Front Boilerplate](public/og-image.png)

## 🚀 Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Internationalization**: [i18next](https://www.i18next.com/)
- **Fonts**: [Outfit](https://fonts.google.com/specimen/Outfit)

## ✨ Features

- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop.
- **Dark Mode**: Global dark theme with glassmorphism effects.
- **Internationalization (i18n)**: Support for English, French, Italian, and Spanish.
- **Interactive Elements**:
  - Animated Features Slider
  - Dynamic Phone Mockups
  - Language Switcher
  - Trial Modal
- **SEO Optimized**: Meta tags and Open Graph support.

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/cal-ai-clone.git
   cd cal-ai-clone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── landing/       # Landing page components (Hero, Features, etc.)
│   ├── layout/        # Layout components (Navbar, Footer)
│   ├── ui/            # Reusable UI components (Buttons, Mockups)
├── locales/           # Translation files
├── routes/            # TanStack Router routes
├── styles.css         # Global styles
├── i18n.ts            # i18n configuration
└── main.tsx           # Entry point
```

## 🌍 Internationalization

Translations are stored in `src/locales/`. To add a new language:

1. Create a new file `src/locales/{lang}.ts`.
2. Import it in `src/i18n.ts`.
3. Add it to the `resources` object.

## 📄 License

This project is for educational purposes only. All design rights belong to [Cal AI](https://calai.app).
