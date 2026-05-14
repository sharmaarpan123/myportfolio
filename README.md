# Arpan Sharma - MERN Stack Developer Portfolio

A modern, professional portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Design**: Premium UI with glassmorphism, gradients, and smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent preference
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Animated Backgrounds**: Particle effects and gradient orbs
- **Interactive Sections**: Projects, skills, and contact form with smooth transitions
- **SEO Optimized**: Meta tags, structured data, and clean URLs
- **Loading Animation**: Elegant loading screen with spinner
- **Scroll to Top**: Floating button for easy navigation

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd myPortfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
myPortfolio/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main portfolio page
│   └── globals.css     # Global styles with Tailwind
├── components/         # Reusable components (future)
├── public/
│   └── images/        # Asset images
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Customization

### Personal Information

Edit the content in `app/page.tsx` to update:
- Hero section name and title
- About me text
- Skills and proficiency levels
- Projects and descriptions
- Contact information

### Colors

Modify color schemes in `tailwind.config.ts` under the `theme.extend.colors` section.

### Images

Replace placeholder images in the `public/images/` directory with your actual project screenshots.

### Social Links

Update social media links in the Navbar, Contact, and Footer components within `page.tsx`.

## Deployment

Build the production bundle:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

The site can be deployed to Vercel, Netlify, or any hosting platform that supports Next.js.

## Performance

- Optimized images with Next.js Image component
- Lazy-loaded sections using Framer Motion
- Minimal JavaScript bundle size
- CSS-only animations where possible

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Credits

Designed and Developed by Arpan Sharma

## License

MIT License - feel free to use this template for your own portfolio.
