# Vercel Deployment Guide

## Prerequisites
- Git repository (GitHub, GitLab, or Bitbucket)
- Vercel account (free tier available)

## Method 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push to Git
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### Step 2: Import to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your Git repository
4. Vercel will automatically detect the configuration from `vercel.json`

### Step 3: Configure (if needed)
The project is pre-configured, but you can override:
- **Framework Preset**: Create React App (auto-detected)
- **Build Command**: `yarn build` (from vercel.json)
- **Output Directory**: `build` (from vercel.json)
- **Install Command**: `yarn install` (from vercel.json)

### Step 4: Deploy
Click "Deploy" - Vercel will build and deploy your app!

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login
```bash
vercel login
```

### Step 3: Deploy
```bash
# From project root
vercel

# For production deployment
vercel --prod
```

## Environment Variables

If your app needs environment variables:

### Via Dashboard:
1. Go to Project Settings
2. Navigate to "Environment Variables"
3. Add variables (must be prefixed with `REACT_APP_`)

### Via CLI:
```bash
vercel env add REACT_APP_API_URL
```

## Post-Deployment

### Custom Domain
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed

### Automatic Deployments
- Every push to `main` branch triggers a production deployment
- Pull requests get preview deployments automatically

## Troubleshooting

### Build Fails
```bash
# Test build locally first
yarn build
```

### Port Already in Use
The app will be deployed on Vercel's infrastructure, no port conflicts

### Environment Variables Not Working
- Ensure they're prefixed with `REACT_APP_`
- Rebuild the project after adding variables

## Performance Optimization

The `vercel.json` includes:
- CI mode disabled for faster builds
- Optimized build commands
- Proper output directory configuration

## Monitoring

After deployment:
- Check deployment logs in Vercel dashboard
- Use Vercel Analytics (optional)
- Monitor build times and errors

## Rollback

If something goes wrong:
1. Go to Deployments tab
2. Find a previous working deployment
3. Click "..." → "Promote to Production"

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Create React App on Vercel](https://vercel.com/guides/deploying-react-with-vercel)
- [Environment Variables Guide](https://vercel.com/docs/environment-variables)
