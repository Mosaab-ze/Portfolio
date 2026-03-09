# MOSAB Zerrad's Portfolio Website

A stunning, dark-themed personal portfolio website built with modern web technologies.

## 🛠️ Tech Stack

- **Next.js 14** - App Router with TypeScript
- **React 18** - Component library
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **React Three Fiber** - 3D graphics with Three.js
- **GSAP** - Advanced scroll animations
- **Lucide React** - Icon library
- **Google Fonts** - Custom typography (Space Grotesk, Inter, JetBrains Mono)

## 📁 Project Structure

```
app/
  layout.tsx          → Root layout with custom cursor, scroll progress, navbar
  page.tsx            → Main page rendering all sections
  globals.css         → Global styles
components/
  sections/
    Hero.tsx          → Hero section with 3D particles background
    About.tsx         → About section with stats and tags
    Skills.tsx        → Skills section with categories and animations
    Education.tsx     → Education timeline with glassmorphism cards
    Projects.tsx      → Featured and other projects grid
    Contact.tsx       → Contact form and social links
  ui/
    Navbar.tsx        → Navigation with active section tracking
    CustomCursor.tsx  → Animated custom cursor
    ScrollProgress.tsx → Top scroll progress bar
    AnimatedText.tsx  → Staggered text animation component
    GlassCard.tsx     → Reusable glassmorphism card component
    SectionTitle.tsx  → Animated section titles
  three/
    ParticlesScene.tsx → React Three Fiber particle field
lib/
  constants.ts        → All portfolio data (centralized)
  animations.ts       → Framer Motion variants and GSAP helpers
types/
  index.ts            → TypeScript interfaces
```

## 🎨 Design Features

- **Dark Futuristic Theme** - Deep navy/black background with electric blue and cyan accents
- **Glassmorphism Cards** - Frosted glass effect with blur and border glow
- **Animated Particles** - 3D floating particle field in hero section
- **Smooth Scroll Animations** - GSAP ScrollTrigger for section reveals
- **Custom Cursor** - Interactive cursor with dot and ring
- **Scroll Progress Bar** - Top indicator showing page scroll progress
- **Responsive Design** - Mobile-first approach with full mobile support

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm run start
```

## 📝 Customization

All portfolio content is centralized in `lib/constants.ts`. Update:
- Personal information (name, bio, location)
- About section paragraphs and stats
- Skills by category with proficiency levels
- Education history
- Projects with descriptions and tech stack
- Contact information and social links

## 🎯 Key Features

- ✨ Smooth page transitions and scroll animations
- 🎨 Dark cyber-minimalist aesthetic
- 📱 Fully responsive (mobile, tablet, desktop)
- ♿ Accessible (ARIA labels, keyboard navigation)
- 🎭 Custom cursor interactions
- 🧬 React Three Fiber 3D particles
- 📊 Animated skill bars with GSAP
- 🔔 Real-time scroll progress indicator
- 📌 Active section highlighting in navbar
- 🎬 Staggered animations with Framer Motion

## 🔗 Key Components

### Hero Section
- Full-screen landing with 3D particle background
- Animated staggered text reveal
- Social media links with hover effects
- Call-to-action buttons
- Scroll indicator

### Skills Section
- Categorized skills (Languages, Frontend, Backend, AI/ML, Tools)
- Animated skill bars with GSAP ScrollTrigger
- Interactive category tabs
- Progress visualization

### Education Timeline
- Vertical timeline with glassmorphism cards
- Animated timeline connectors
- Course highlights and tags
- Responsive layout

### Projects Gallery
- Featured and other projects sections
- Project cards with descriptions
- Tech stack badges
- GitHub and demo links
- Category tags

### Contact Section
- Quick contact form
- Direct contact method cards
- Email, GitHub, and LinkedIn links
- Animated form inputs

## 🎯 Performance Optimizations

- Code splitting with dynamic imports for Three.js
- Image optimization with Next.js Image component
- CSS-in-JS with Tailwind for minimal bundle size
- Lazy loading for off-screen elements
- Optimized animations with GPU acceleration

## 📋 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This portfolio website is open source and available for personal use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

**Built with ❤️ by MOSAB Zerrad**
