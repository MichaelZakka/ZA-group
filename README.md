# ZA Gıda Landing Page

A modern, professional landing page for ZA Gıda, a Turkish food products company established in 1998. Built with Next.js and pure CSS (no frameworks).

## 🎨 Brand Identity

### Colors
- **Primary Green**: `#2a693f` - Main CTAs, headings, important accents
- **Black**: `#000000` - Text, logos, strong contrast elements
- **Red**: `#c8292f` - Secondary accents, highlights, hover states
- **White**: `#ffffff` - Clean spacing, card backgrounds

### Typography
- **Primary Font**: Cairo font family (for all text)
- Clean, modern Arabic-friendly typeface
- Bilingual content throughout (Arabic & English)

## 📋 Page Sections

1. **Navigation Header** - Sticky header with logo, bilingual menu, and mobile responsive design
2. **Hero Section** - Full-width hero with company branding and smooth scroll indicator
3. **About Company** - Company history, core values (Quality, Continuity, Trust)
4. **Product Showcase** - Four main products: Salep, Cream Chantilly, Hot Chocolate, Caramel
5. **Vision & Mission** - Side-by-side cards highlighting company goals
6. **Subsidiary Companies** - Grid layout for affiliated brands
7. **Target Audience** - Icon-based showcase of key customer segments
8. **Footer** - Contact information, social media, quick links

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🛠️ Technology Stack

- **Framework**: Next.js 16.1.6
- **React**: 19.2.3
- **Styling**: CSS Modules (no Tailwind or CSS frameworks)
- **TypeScript**: Full type safety
- **Fonts**: Google Fonts (Cairo, Inter)

## 📁 Project Structure

```
sa7-group/
├── app/
│   ├── components/          # All React components
│   │   ├── Header.tsx
│   │   ├── Header.module.css
│   │   ├── Hero.tsx
│   │   ├── Hero.module.css
│   │   ├── About.tsx
│   │   ├── About.module.css
│   │   ├── Products.tsx
│   │   ├── Products.module.css
│   │   ├── Vision.tsx
│   │   ├── Vision.module.css
│   │   ├── Subsidiaries.tsx
│   │   ├── Subsidiaries.module.css
│   │   ├── TargetAudience.tsx
│   │   ├── TargetAudience.module.css
│   │   ├── Footer.tsx
│   │   └── Footer.module.css
│   ├── globals.css          # Global styles & CSS variables
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Main landing page
├── public/                  # Static assets (includes logo.png)
├── package.json
└── README.md
```

## 🎯 Features

### Design
- ✅ Clean, spacious sections with generous white space
- ✅ Solid colors only (no gradients per design preference)
- ✅ Fully responsive (mobile-first approach)
- ✅ Maximum width container (1200px)
- ✅ Consistent spacing system (multiples of 8px)

### Navigation
- ✅ Fixed/sticky header with logo
- ✅ Smooth scroll to sections
- ✅ Active section highlighting
- ✅ Mobile hamburger menu with slide-in animation
- ✅ Overlay for mobile menu
- ✅ Bilingual navigation labels

### Interactions
- ✅ Smooth scroll behavior
- ✅ Fade-in animations on scroll (Intersection Observer)
- ✅ Hover effects with smooth transitions
- ✅ Professional micro-interactions
- ✅ Animated logo and icons

### Accessibility
- ✅ Semantic HTML structure
- ✅ ARIA labels where needed
- ✅ Keyboard navigation support
- ✅ Color contrast compliance

### Performance
- ✅ Optimized with Next.js Image component
- ✅ Fast loading, minimal dependencies
- ✅ CSS Modules for scoped styling
- ✅ No external CSS frameworks

## 🔧 Customization

### Adding New Products

Edit `app/components/Products.tsx` and add to the `products` array:

```typescript
{
  id: 5,
  nameAr: 'المنتج الجديد',
  nameEn: 'New Product',
  descriptionAr: 'وصف المنتج',
  descriptionEn: 'Product description',
  icon: ( /* SVG icon */ ),
}
```

### Changing Colors

Update CSS variables in `app/globals.css`:

```css
:root {
  --color-primary-green: #2a693f;
  --color-black: #000000;
  --color-red: #c8292f;
  --color-white: #ffffff;
}
```

### Adding New Sections

1. Create component file: `app/components/NewSection.tsx`
2. Create styles: `app/components/NewSection.module.css`
3. Import in `app/page.tsx`
4. Follow existing patterns for animations and responsiveness

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 968px
- **Desktop**: 968px+

## 🌐 Bilingual Support

All sections include both Arabic and English content:
- Arabic text uses Cairo font
- English text uses Inter font
- Right-to-left (RTL) layout set in root layout
- Clear visual hierarchy for both languages

## 🎨 Animation System

The site uses CSS animations and Intersection Observer for scroll-triggered effects:
- `fadeIn` - Basic fade in
- `fadeInUp` - Fade in with upward movement
- `scaleIn` - Scale animation
- `slideInRight/Left` - Slide animations
- Custom hover effects per section

## 📄 License

© 2026 ZA Gıda. All Rights Reserved.

## 🤝 Contributing

This is a private project for SA7 Group / ZA Gıda.

## 📞 Contact

For questions or support, contact the development team.

---

**Built with ❤️ for ZA Gıda - Quality and Trust Since 1998**
