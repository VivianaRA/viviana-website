# Viviana Rodríguez Almanza — Personal Website

Built with **Next.js 14 + shadcn/ui design + Tailwind CSS**, deployed to **Vercel**.

## Setup

### 1. Install Node.js (if not yet installed)
Download from https://nodejs.org — choose the LTS version.

### 2. Install dependencies
```bash
cd viviana-website
npm install
```

### 3. Run locally
```bash
npm run dev
```
Then open http://localhost:3000

### 4. Build for production
```bash
npm run build
```

## Deploying to Vercel
1. Push this folder to a GitHub repository
2. Go to vercel.com → New Project → Import your repo
3. Click Deploy (zero config needed — Vercel auto-detects Next.js)

## Customizations needed

### Update LinkedIn URL
Search for `YOUR-LINKEDIN-URL` in these files and replace with your actual LinkedIn profile slug:
- `components/Navbar.tsx` (line with Download CV) — not needed here
- `components/Hero.tsx`
- `components/Contact.tsx`

Example: `https://linkedin.com/in/viviana-rodriguez-almanza`

### Add your profile photo
1. Copy your headshot to `public/photo.jpg`
2. In `components/Hero.tsx`, comment out the VR monogram block and uncomment the `<Image>` tag

### Add your CV PDF
Copy your CV PDF to `public/Viviana_Rodriguez_Resume.pdf`
The "Download CV" button in the navbar will then serve it directly.

## Color theme
Colors are defined in `tailwind.config.ts`:
- Navy: `#1a2744`
- Gold: `#c9a84c`

To change them, update the hex values in `tailwind.config.ts`.
