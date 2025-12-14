# three.web - Next.js Website

A modern Next.js website for three.web, featuring AI automation services with a beautiful 3D background powered by Spline.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout with fonts
│   │   ├── page.tsx         # Main page
│   │   └── globals.css      # Global styles
│   └── components/
│       ├── Header.tsx       # Navigation header
│       ├── Hero.tsx         # Hero section
│       ├── About.tsx        # About section
│       ├── Services.tsx     # Services grid
│       ├── Pricing.tsx      # Interactive pricing section
│       ├── Footer.tsx       # Footer/Contact section
│       └── SplineBackground.tsx  # 3D background component
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Spline 3D** background viewer
- **Responsive design** for all devices
- **Interactive pricing** component with React hooks
- **Custom fonts**: Crimson Pro (primary) and Caveat (script)

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React Icons
- Spline 3D Viewer

