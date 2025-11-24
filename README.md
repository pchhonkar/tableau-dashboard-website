# Data Insights Dashboard

A clean, simple, and professional website for showcasing interactive Tableau Public dashboards. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Clean & Modern Design** - Minimal UI with professional academic feel
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- 🔄 **Easy Dashboard Switching** - Simple configuration to add multiple dashboards
- 🎯 **Responsive Iframe** - Tableau dashboards embed cleanly without scrollbars
- ⚡ **Fast Performance** - Built on Next.js 14 with App Router
- 📝 **TypeScript** - Type-safe code for better development experience

## Getting Started

### Prerequisites

- Node.js 18 or higher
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
npm start
```

## Project Structure

```
app/
├── layout.tsx           # Root layout with Navbar and Footer
├── page.tsx             # Home page with hero section
├── dashboard/
│   └── page.tsx         # Dashboard page with Tableau embed
└── about/
    └── page.tsx         # About page

components/
├── Navbar.tsx           # Navigation bar with mobile menu
├── Footer.tsx           # Simple footer
└── ResponsiveFrame.tsx  # Reusable iframe component for Tableau

```

## Customization Guide

### Adding More Dashboards

To add additional Tableau dashboards, edit `app/dashboard/page.tsx`:

```typescript
const dashboards = [
  {
    id: "tokyo-2025",
    name: "World Athletics Championships 2025 – Tokyo",
    url: "https://public.tableau.com/views/...",
    description: "Your description here"
  },
  // Add new dashboard here:
  {
    id: "new-dashboard",
    name: "My New Dashboard",
    url: "https://public.tableau.com/views/YOUR_DASHBOARD_URL",
    description: "Description of your new dashboard"
  }
];
```

### Changing the Tableau Dashboard

1. Go to your Tableau Public dashboard
2. Click the "Share" button
3. Copy the embed link
4. Replace the `url` in the `dashboards` array in `app/dashboard/page.tsx`

### Customizing Colors

The site uses Tailwind CSS. Main colors are:
- Primary: `blue-700` (buttons, links)
- Background: `gray-50`, `gray-100`
- Text: `gray-900`, `gray-700`, `gray-600`

To change colors, search and replace in the component files, or customize `tailwind.config.ts`.

### Adjusting Iframe Aspect Ratio

In `app/dashboard/page.tsx`, modify the `aspectRatio` prop in the `ResponsiveFrame` component:

```typescript
<ResponsiveFrame
  src={selectedDashboard.url}
  title={selectedDashboard.name}
  aspectRatio="16/10"  // Change this (e.g., "16/9", "4/3")
/>
```

### Updating About Page Content

Edit `app/about/page.tsx` to update:
- Professor name
- Department and university information
- Research focus and purpose
- Any other descriptive content

### Changing Site Title

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your Site Title",
  description: "Your description",
};
```

## Pages

### Home (`/`)
- Hero section with title and subtitle
- Call-to-action button linking to dashboard
- Clean, welcoming design

### Dashboard (`/dashboard`)
- Embedded Tableau Public visualization
- Responsive iframe that adjusts to screen size
- Dashboard selector dropdown (when multiple dashboards are configured)
- Instructions for adding more dashboards

### About (`/about`)
- Project description
- Research information placeholders
- Technical stack details

## Technical Details

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: React functional components with hooks
- **Visualization**: Tableau Public (iframe embed)

## Mobile Responsiveness

- Responsive navbar with hamburger menu on mobile
- Full-width Tableau iframe on all screen sizes
- Maintains aspect ratio without horizontal scrolling
- Touch-friendly buttons and navigation

## Browser Support

Works on all modern browsers:
- Chrome, Edge, Safari, Firefox (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Tips for Best Results

1. **Tableau Dashboard Size**: For best mobile experience, use Tableau's "Automatic" sizing option when creating your dashboard
2. **Testing**: Always test on multiple screen sizes using browser developer tools
3. **Loading Time**: Large Tableau dashboards may take time to load; consider a loading indicator for production use
4. **HTTPS**: Deploy on a platform that supports HTTPS for proper Tableau embed functionality

## Deployment

This site can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

For Vercel:
```bash
npm install -g vercel
vercel
```

## License

This project is a template for academic use. Customize as needed for your research or class projects.

## Support

For issues or questions:
- Check the [Next.js documentation](https://nextjs.org/docs)
- Refer to [Tableau Public documentation](https://public.tableau.com/)
- Review [Tailwind CSS documentation](https://tailwindcss.com/docs)
