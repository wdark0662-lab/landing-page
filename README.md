# Create Landing Page

A modern, interactive landing page built with React, TypeScript, and Tailwind CSS. Features beautiful UI components, smooth animations, and a responsive design.

## ✨ Features

- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Fast development with Vite
- 🧩 Comprehensive UI component library (Radix UI + shadcn/ui)
- 🎭 Smooth animations with Motion
- 💳 Interactive pricing sections
- 📱 Fully responsive and mobile-friendly
- 🎯 Call-to-action modals and interactive content
- 🌈 Material UI components integration

## 🛠️ Tech Stack

- **Framework**: React 18.3.1
- **Language**: TypeScript
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.12
- **UI Components**: Radix UI, shadcn/ui, Material UI
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React, Material UI Icons

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** or **pnpm** (package manager)

## 🚀 Getting Started

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

or if you're using pnpm:

```bash
pnpm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Building for Production

To create a production build:

```bash
npm run build
```

The optimized build will be output to the `dist` directory.

## 📁 Project Structure

```
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── ui/          # Reusable UI components (shadcn/ui)
│   │   │   ├── CTAModal.tsx
│   │   │   ├── InteractiveContent.tsx
│   │   │   ├── InteractiveHeader.tsx
│   │   │   ├── PricingCard.tsx
│   │   │   └── PricingSection.tsx
│   │   └── App.tsx
│   ├── assets/              # Images and static assets
│   ├── imports/             # Imported components and SVGs
│   ├── styles/              # CSS and styling files
│   └── main.tsx            # Application entry point
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## 🎨 Key Components

- **InteractiveHeader**: Dynamic header component with navigation
- **PricingSection**: Pricing plans display with cards
- **CTAModal**: Call-to-action modal dialogs
- **InteractiveContent**: Engaging content sections with animations

## 📝 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production

## 🤝 Contributing

This is a code bundle project. Feel free to customize and extend it according to your needs.

## 📄 License

This project is private and proprietary.

---

**Note**: Make sure to have React and React DOM installed as peer dependencies before running the project.
