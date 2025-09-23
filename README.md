# Jackson E. Francis - Personal Portfolio Website

A modern, responsive portfolio website showcasing biomedical engineering expertise and the Synaptix rehabilitation technology startup.

## 🚀 Live Demo

Visit the live website: [https://jacksonfrancis.dev](https://jacksonfrancis.dev)

## ✨ Features

- **Modern Design**: Black theme with purple accents, professional typography
- **Fully Responsive**: Mobile-first design optimized for all screen sizes
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Performance**: Optimized with lazy loading and smooth animations
- **SEO Optimized**: Rich metadata, sitemap, and structured data
- **Interactive**: Smooth scroll animations and micro-interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Fonts**: Inter (Google Fonts)
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

Before running this project, ensure you have:

- Node.js 18.0 or later
- npm or yarn package manager
- Git (for version control)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/personalwebsite.git
cd personalwebsite
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### 4. Build for Production

```bash
npm run build
# or
yarn build
```

### 5. Start Production Server

```bash
npm start
# or
yarn start
```

## 📁 Project Structure

```
personalwebsite/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── sitemap.ts         # Dynamic sitemap
│   │   └── robots.ts          # Robots.txt
│   ├── components/            # React components
│   │   ├── Navigation.tsx     # Navigation bar
│   │   ├── Hero.tsx          # Hero section
│   │   ├── Footer.tsx        # Footer
│   │   └── SectionHeader.tsx # Reusable section headers
│   ├── hooks/                 # Custom React hooks
│   │   └── useScrollAnimation.ts
│   └── data/                  # Content data files
│       ├── projects.json      # Project information
│       └── skills.json        # Skills data
├── public/                    # Static assets
│   ├── resume.pdf            # Resume PDF
│   └── og-image.jpg          # Open Graph image
├── tailwind.config.ts        # Tailwind configuration
├── next.config.js            # Next.js configuration
└── package.json              # Dependencies
```

## 🎨 Customization

### Updating Content

#### Projects
Edit `src/data/projects.json` to update project information:

```json
{
  "projects": [
    {
      "id": 1,
      "title": "Project Title",
      "description": "Project description...",
      "tools": ["MATLAB", "Python", "Arduino"],
      "outcome": "Project outcome...",
      "links": {
        "github": "https://github.com/username/repo",
        "demo": "https://demo-url.com"
      }
    }
  ]
}
```

#### Skills
Edit `src/data/skills.json` to update skills:

```json
{
  "technical": {
    "programming": ["MATLAB", "Python", "C++"],
    "hardware": ["Arduino", "EMG Systems"],
    "design": ["SolidWorks", "SLA 3D Printing"]
  },
  "certifications": [
    "BSL-2 Certified",
    "Certified Personal Trainer"
  ]
}
```

#### Personal Information
Update personal details in `src/app/page.tsx`:
- Contact information
- Bio text
- Resume download link

### Styling

#### Colors
Update the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Purple accent colors
    400: '#a855f7',
    600: '#7c3aed',
    // ... other shades
  },
  dark: {
    // Dark background colors
    800: '#1e293b',
    900: '#0f172a',
    // ... other shades
  }
}
```

#### Typography
Modify font settings in `src/app/globals.css`:

```css
@layer base {
  h1 {
    @apply text-3xl sm:text-4xl md:text-5xl lg:text-6xl;
  }
  /* ... other heading styles */
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**
   - Go to [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

2. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

3. **Environment Variables**
   - No environment variables required for basic setup

4. **Deploy**
   - Click "Deploy" and your site will be live!

### Netlify

1. **Build Settings**
   - Build Command: `npm run build`
   - Publish Directory: `.next`

2. **Deploy**
   - Connect your repository
   - Configure build settings
   - Deploy!

### Manual Deployment

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Export Static Files** (if needed)
   ```bash
   npm run export
   ```

3. **Upload to Server**
   - Upload the `out` folder to your web server
   - Configure your server for SPA routing

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

### Adding New Sections

1. **Create Component**
   ```typescript
   // src/components/NewSection.tsx
   const NewSection = () => {
     return (
       <section id="new-section" className="section-padding bg-slate-900">
         {/* Section content */}
       </section>
     )
   }
   ```

2. **Add to Main Page**
   ```typescript
   // src/app/page.tsx
   import NewSection from '@/components/NewSection'
   
   // Add to JSX
   <NewSection />
   ```

3. **Update Navigation**
   ```typescript
   // src/components/Navigation.tsx
   const navItems = [
     // ... existing items
     { name: 'New Section', href: '#new-section' }
   ]
   ```

### Performance Optimization

- **Images**: Use Next.js Image component for optimized loading
- **Fonts**: Preload critical fonts in layout.tsx
- **Animations**: Use CSS transforms for better performance
- **Bundle Size**: Monitor with `npm run build` output

## 🐛 Troubleshooting

### Common Issues

**Build Errors**
- Ensure Node.js version is 18.0+
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run type-check`

**Styling Issues**
- Verify Tailwind classes are properly configured
- Check for conflicting CSS rules
- Ensure proper Tailwind purging

**Deployment Issues**
- Verify build command and output directory
- Check for environment-specific configurations
- Review deployment logs for specific errors

### Getting Help

- Check the [Next.js Documentation](https://nextjs.org/docs)
- Review [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- Open an issue in this repository

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Jackson E. Francis**
- Email: jef222@miami.edu
- LinkedIn: [Jackson Francis](https://linkedin.com/in/jacksonfrancis)
- GitHub: [@jacksonfrancis](https://github.com/jacksonfrancis)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first styling
- Vercel for seamless deployment
- All contributors and supporters

---

**Built with ❤️ by Jackson E. Francis**