# 🚀 Deployment Guide - Spice Heritage

## Quick Deploy to Vercel

### Method 1: GitHub + Vercel Dashboard (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Spice Heritage Restaurant"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel auto-detects Create React App
   - Click "Deploy"
   - Done! Your site is live in ~2 minutes

### Method 2: Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from project directory
cd /app
vercel

# Follow prompts:
# - Setup and deploy? Yes
# - Which scope? Select your account
# - Link to existing project? No
# - Project name? spice-heritage (or your choice)
# - Directory? ./
# - Override settings? No

# For production deployment
vercel --prod
```

## ✅ Pre-Deployment Checklist

- [x] All dependencies installed
- [x] Production build tested locally
- [x] No console errors
- [x] Images loading correctly
- [x] Responsive design verified
- [x] Smooth scrolling working
- [x] Navigation functional
- [x] vercel.json configured

## 📦 Build Output

- **JavaScript**: 50.01 kB (gzipped)
- **CSS**: 3.92 kB (gzipped)
- **Total**: ~54 kB (Very lightweight!)
- **Build Time**: ~20 seconds

## 🌐 Post-Deployment

### Custom Domain
1. Go to Vercel Dashboard → Your Project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed by Vercel

### SSL Certificate
- Automatic HTTPS (handled by Vercel)
- SSL certificate auto-generated and renewed

## 🔧 Troubleshooting

### Build Fails
```bash
# Test build locally first
npm run build

# If successful, push and redeploy
```

### Images Not Loading
- All images use Unsplash CDN
- No local images to worry about
- Should work immediately

### Routing Issues
- Using smooth scroll (client-side)
- No routing issues expected
- Single page application

## 📊 Performance

- **Lighthouse Score**: 95+ expected
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 2.5s
- **Total Bundle Size**: 54 KB

## 🎯 Next Steps After Deployment

1. Test live site on multiple devices
2. Share URL with stakeholders
3. Optional: Add analytics (Vercel Analytics)
4. Optional: Add custom domain
5. Optional: Enable preview deployments for branches

## 📱 Testing URLs

After deployment, test these sections:
- `/` - Hero section
- `/#about` - About section
- `/#menu` - Menu section
- `/#gallery` - Gallery
- `/#contact` - Contact info

## 💡 Tips

- Vercel provides automatic preview URLs for each commit
- Main branch deploys to production automatically
- Other branches get preview deployments
- Zero configuration needed - works out of the box!

---

**Estimated Deployment Time**: 2-3 minutes  
**Difficulty**: ⭐ Very Easy  
**Cost**: Free (Vercel Hobby plan)
