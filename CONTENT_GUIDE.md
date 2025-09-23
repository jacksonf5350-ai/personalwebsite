# Content Update Guide

This guide explains how to update various content on the Jackson E. Francis portfolio website without touching the code.

## 📝 Quick Updates

### Personal Information

**File:** `src/app/page.tsx`

**Contact Information:**
```typescript
// Update in Contact section
<div>
  <h4 className="text-lg font-semibold text-white mb-2">Email</h4>
  <p className="text-gray-300">jef222@miami.edu</p>
  <p className="text-gray-300">jacksonf5350@gmail.com</p>
</div>
```

**Bio Text:**
```typescript
// Update in About section
<p className="text-lg text-gray-300 leading-relaxed mb-6">
  Your updated bio text here...
</p>
```

### Resume PDF

**File:** `public/resume.pdf`
- Replace the existing PDF with your updated resume
- Keep the filename as `resume.pdf`
- The download button will automatically use the new file

## 🛠️ Structured Content Updates

### Projects

**File:** `src/data/projects.json`

```json
{
  "projects": [
    {
      "id": 1,
      "title": "Your Project Title",
      "description": "Detailed project description...",
      "tools": ["Tool1", "Tool2", "Tool3"],
      "outcome": "Project results and achievements...",
      "links": {
        "github": "https://github.com/username/repo",
        "demo": "https://demo-url.com"
      }
    }
  ]
}
```

**To add a new project:**
1. Copy an existing project object
2. Update the `id` (use next sequential number)
3. Fill in your project details
4. Save the file

### Skills

**File:** `src/data/skills.json`

**Technical Skills:**
```json
{
  "technical": {
    "programming": ["MATLAB", "Python", "C++", "JavaScript"],
    "hardware": ["Arduino", "EMG Systems", "Signal Processing"],
    "design": ["SolidWorks", "SLA 3D Printing", "CAD/CAM"]
  }
}
```

**Certifications:**
```json
{
  "certifications": [
    {
      "category": "Laboratory Safety",
      "items": ["BSL-2 Certified"]
    },
    {
      "category": "Fitness & Health",
      "items": ["CPT", "Nutritionist"]
    }
  ]
}
```

## 🎨 Visual Customization

### Colors

**File:** `tailwind.config.ts`

```typescript
colors: {
  primary: {
    400: '#a855f7',  // Light purple
    600: '#7c3aed',  // Main purple
    700: '#6d28d9',  // Dark purple
  },
  dark: {
    800: '#1e293b',  // Dark gray
    900: '#0f172a',  // Black
  }
}
```

### Typography

**File:** `src/app/globals.css`

```css
h1 {
  @apply text-3xl sm:text-4xl md:text-5xl lg:text-6xl;
}
```

## 📱 Adding New Sections

### 1. Create the Section Component

**File:** `src/components/NewSection.tsx`

```typescript
const NewSection = () => {
  return (
    <section id="new-section" className="section-padding bg-slate-900">
      <div className="container-custom">
        <h2 className="text-4xl font-bold text-white mb-8">New Section</h2>
        <p className="text-gray-300">Your content here...</p>
      </div>
    </section>
  )
}

export default NewSection
```

### 2. Add to Main Page

**File:** `src/app/page.tsx`

```typescript
import NewSection from '@/components/NewSection'

// Add in the JSX
<NewSection />
```

### 3. Update Navigation

**File:** `src/components/Navigation.tsx`

```typescript
const navItems = [
  // ... existing items
  { name: 'New Section', href: '#new-section' }
]
```

## 🔧 Advanced Customization

### Adding Animations

**File:** `src/hooks/useScrollAnimation.ts`

```typescript
// Custom animation hook
export const useCustomAnimation = (threshold = 0.1) => {
  // Your custom animation logic
}
```

### SEO Updates

**File:** `src/app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: 'Your Updated Title',
  description: 'Your updated description...',
  // ... other metadata
}
```

## 🚀 Deployment After Updates

### Local Testing

```bash
npm run dev
```

### Build and Test

```bash
npm run build
npm start
```

### Deploy

**Vercel:**
- Push to GitHub
- Vercel auto-deploys

**Netlify:**
- Push to GitHub
- Netlify auto-deploys

## 📋 Content Checklist

Before updating content, consider:

- [ ] **Accuracy**: Is all information current and accurate?
- [ ] **Consistency**: Does the tone match the rest of the site?
- [ ] **Completeness**: Are all required fields filled?
- [ ] **Links**: Do all external links work?
- [ ] **Images**: Are all images optimized and properly sized?
- [ ] **Mobile**: Does it look good on mobile devices?

## 🆘 Troubleshooting

### Common Issues

**Content not updating:**
- Clear browser cache
- Restart development server
- Check for syntax errors in JSON files

**Styling issues:**
- Verify Tailwind classes are correct
- Check for missing closing tags
- Ensure proper indentation

**Build errors:**
- Run `npm run type-check`
- Check console for specific error messages
- Verify all imports are correct

### Getting Help

- Check the main README.md
- Review Next.js documentation
- Open an issue in the repository

---

**Remember:** Always test changes locally before deploying to production!

