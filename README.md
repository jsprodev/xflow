# NEXUS AI - 2026 Cyberpunk SaaS Landing Page 🚀

A cutting-edge, futuristic SaaS landing page built with the latest Next.js 15, React 19, and Tailwind CSS. Features a bold cyberpunk aesthetic with neon colors, advanced animations, and premium design.

![NEXUS AI](https://img.shields.io/badge/NEXT.JS-15.1.3-000000?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/REACT-19.0.0-61DAFB?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/TAILWIND-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎨 Unique Cyberpunk Design
- **Neon Color Palette**: Cyan, Pink, Yellow, Green neon accents
- **Dark Theme**: Deep space-inspired dark backgrounds
- **Glass Morphism**: Frosted glass UI elements
- **Grain Texture**: Film grain overlay for premium feel
- **Grid Patterns**: Futuristic grid backgrounds

### 🎭 Advanced Animations
- **Framer Motion**: Smooth, performant animations
- **Glow Effects**: Pulsing neon glows and shadows
- **Float Animations**: Floating cards and elements
- **Scroll Triggers**: Elements animate on scroll
- **Hover States**: Interactive micro-interactions

### 💎 Premium Components
- **Navbar**: Glassmorphic navigation with mobile menu
- **Hero**: Bold headline with 3D floating cards
- **Features**: 6 feature cards with icons and hover effects
- **Pricing**: 3 pricing tiers with gradient accents
- **Stats**: Animated statistics with social proof
- **Testimonials**: Customer quotes with avatars
- **CTA**: High-impact call-to-action section
- **Footer**: Comprehensive footer with newsletter

### ⚡ Technical Excellence
- **Next.js 15**: Latest App Router with server components
- **React 19**: Latest React features
- **TypeScript**: Full type safety
- **Tailwind CSS**: Utility-first styling
- **Custom Fonts**: Orbitron (display) + Space Mono (body)
- **Responsive**: Mobile-first design
- **Performance**: Optimized animations and images

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

1. **Extract and navigate**:
\`\`\`bash
cd nexus-saas
\`\`\`

2. **Install dependencies**:
\`\`\`bash
npm install
\`\`\`

3. **Run development server**:
\`\`\`bash
npm run dev
\`\`\`

4. **Open browser**:
Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
nexus-saas/
├── app/
│   ├── globals.css          # Global styles + custom CSS
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Hero.tsx             # Hero section
│   ├── Features.tsx         # Features grid
│   ├── Pricing.tsx          # Pricing cards
│   ├── Stats.tsx            # Stats + Testimonials
│   ├── CTA.tsx              # Call-to-action
│   └── Footer.tsx           # Footer
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
\`\`\`

## 🎨 Customization

### Colors
Edit `tailwind.config.ts`:
\`\`\`typescript
colors: {
  neon: {
    cyan: '#00FFF5',      // Change neon colors
    pink: '#FF10F0',
    yellow: '#FFE600',
    green: '#39FF14',
  },
}
\`\`\`

### Fonts
Current fonts (Google Fonts):
- **Display**: Orbitron (headlines)
- **Body**: Space Mono (text)

Change in `app/globals.css`:
\`\`\`css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');
\`\`\`

### Content
- **Hero Text**: Edit `components/Hero.tsx`
- **Features**: Modify array in `components/Features.tsx`
- **Pricing**: Update plans in `components/Pricing.tsx`
- **Testimonials**: Change quotes in `components/Stats.tsx`

### Animations
Customize in `tailwind.config.ts`:
\`\`\`typescript
animation: {
  'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
  // Add your animations
}
\`\`\`

## 🎯 Design Philosophy

This design breaks away from typical SaaS templates:

1. **Bold Cyberpunk Aesthetic**: Inspired by sci-fi and futuristic interfaces
2. **Neon Accents**: Strategic use of glowing colors
3. **Dark Theme**: Space-inspired backgrounds
4. **Grain Texture**: Adds premium, film-like quality
5. **Geometric Patterns**: Grids and angular elements
6. **Custom Typography**: Distinctive fonts (not Inter/Roboto)
7. **Advanced Animations**: Smooth, purposeful motion

## 📱 Responsive Design

Fully responsive breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ⚡ Performance

- **Static Generation**: Pages pre-rendered at build time
- **Image Optimization**: Next.js automatic image optimization
- **Font Optimization**: Google Fonts optimized loading
- **Code Splitting**: Automatic route-based splitting
- **CSS Purging**: Unused Tailwind classes removed

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms
- **Netlify**: Install Next.js plugin
- **AWS Amplify**: Follow Next.js deployment guide
- **Self-hosted**: Build with `npm run build` and `npm start`

## 📜 Scripts

\`\`\`bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
\`\`\`

## 🎯 SEO Optimized

- Semantic HTML structure
- Meta tags configured
- Open Graph support
- Proper heading hierarchy
- Alt text for images

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.1.3 | React framework |
| React | 19.0.0 | UI library |
| TypeScript | 5.7.2 | Type safety |
| Tailwind CSS | 3.4.17 | Styling |
| Framer Motion | 11.15.0 | Animations |
| Lucide React | 0.460.0 | Icons |

## 🌟 Unique Features

1. **Custom Cursor**: Neon cursor effects (desktop)
2. **Grain Filter**: Film grain animation overlay
3. **Glow Effects**: CSS-based neon glows
4. **3D Transforms**: Perspective and rotate effects
5. **Glass Morphism**: Backdrop blur UI elements
6. **Scan Lines**: Retro-futuristic scan line effects
7. **Corner Accents**: Geometric border details

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

- **Design**: Original cyberpunk-inspired design
- **Fonts**: Google Fonts (Orbitron, Space Mono)
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 💬 Support

For issues or questions:
1. Check the documentation
2. Review existing GitHub issues
3. Open a new issue with details

---

**Built with 💜 using Next.js 15, React 19, and cutting-edge web technologies**

**Ready to launch your AI SaaS in 2026** 🚀
