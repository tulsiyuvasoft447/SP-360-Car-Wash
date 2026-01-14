# SP-360 Car Wash

A modern, single-page Next.js application for SP-360 Car Wash - Bengaluru's first-ever touchless automatic car wash service.

## Features

- 🚗 Modern, dark-themed design with orange and blue/teal accents
- 📱 Fully responsive layout
- ⚡ Built with Next.js 14 and Tailwind CSS
- 🎨 Uses Barlow Semi Condensed font
- 🖼️ Optimized images with Next.js Image component
- 📋 Interactive FAQ section
- 💰 Pricing section with multiple wash packages

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles with Tailwind and Barlow font
│   ├── layout.tsx        # Root layout component
│   └── page.tsx          # Main page component
├── components/
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section with CTA
│   ├── About.tsx         # About section
│   ├── Services.tsx      # Services cards
│   ├── BeforeAfter.tsx   # Before/After comparison
│   ├── Pricing.tsx       # Pricing plans
│   ├── FAQ.tsx           # FAQ accordion
│   └── Footer.tsx        # Footer with contact info
└── public/               # Static assets
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Barlow Semi Condensed** - Google Fonts

## Build for Production

```bash
npm run build
npm start
```

## Customization

- Colors can be customized in `tailwind.config.js`
- Content can be updated in respective component files
- Images can be replaced in the `public` directory or updated URLs in components
