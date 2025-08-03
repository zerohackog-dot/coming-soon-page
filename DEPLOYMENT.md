# 🚀 Deployment Guide

## Quick Deploy Options

### Option 1: Vercel (Recommended - 2 minutes)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd coming-soon-page
vercel

# Follow the prompts - it's super easy!
```

### Option 2: Netlify (Drag & Drop)
```bash
# Build the project
npm run build

# The build output will be in the .next folder
# Drag the entire project folder to Netlify
```

### Option 3: GitHub Pages
```bash
# Build and export
npm run export

# Upload the 'out' folder to GitHub Pages
```

## 🎯 **Recommended: Vercel**

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd coming-soon-page
   vercel
   ```

3. **Follow the prompts:**
   - Login to Vercel (or create account)
   - Choose project name
   - Deploy!

4. **Get your URL:**
   - Vercel will give you a URL like: `https://your-project.vercel.app`
   - You can add a custom domain later

## 🌐 **Custom Domain Setup**

### Vercel:
1. Go to your project dashboard
2. Settings → Domains
3. Add your domain
4. Update DNS records

### Netlify:
1. Site settings → Domain management
2. Add custom domain
3. Update DNS records

## 📁 **Project Structure**
```
coming-soon-page/
├── src/app/page.tsx          # Main page
├── public/Group 2.png        # Logo
├── tailwind.config.ts        # Styling
├── package.json              # Dependencies
└── README.md                 # Documentation
```

## 🔧 **Environment Variables**
No environment variables needed for this project!

## 🎨 **Customization**
- Update company name in `src/app/page.tsx`
- Change colors in `tailwind.config.ts`
- Replace logo in `public/Group 2.png`

## 📞 **Support**
If you need help with deployment, check:
- Vercel docs: https://vercel.com/docs
- Netlify docs: https://docs.netlify.com
- GitHub Pages docs: https://pages.github.com 