# Deployment Guide for Squarespace Domain

## Important Note
Squarespace doesn't natively host React applications. You'll need to deploy your app to a static hosting service and connect your Squarespace domain to it.

## Recommended Deployment Options

### Option 1: Vercel (Recommended - Easiest)
Vercel offers free hosting with automatic deployments and easy domain connection.

#### Steps:
1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **Connect Your Squarespace Domain**:
   - In Vercel project settings → Domains
   - Add your domain (e.g., `yourdomain.com`)
   - Follow DNS setup instructions
   - Update DNS records in Squarespace:
     - Go to Squarespace → Settings → Domains → DNS Settings
     - Add CNAME record: `www` → `cname.vercel-dns.com`
     - Add A record: `@` → Vercel's IP (shown in Vercel dashboard)

---

### Option 2: Netlify (Alternative)
Similar to Vercel, also free and easy.

#### Steps:
1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/Login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Connect Your Domain**:
   - Site settings → Domain management
   - Add custom domain
   - Configure DNS in Squarespace (similar to Vercel)

---

### Option 3: GitHub Pages (Free but requires setup)

#### Steps:
1. **Update vite.config.ts** for GitHub Pages:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/', // Add this if deploying to subdirectory
     // ... rest of config
   })
   ```

2. **Add deployment script** to package.json:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

---

## Manual Deployment (Advanced)

If you want to manually upload files:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Upload dist folder contents**:
   - Upload all files from the `dist` folder to your web hosting
   - Ensure `index.html` is in the root
   - Maintain folder structure

3. **Configure your web server** to:
   - Serve `index.html` for all routes (SPA routing)
   - Enable gzip compression
   - Set proper cache headers

---

## Domain Configuration in Squarespace

### For External Hosting (Vercel/Netlify):

1. Go to Squarespace → Settings → Domains
2. Click your domain → DNS Settings
3. Add DNS records as provided by your hosting service:
   - **CNAME** for www subdomain
   - **A record** for root domain (@)
4. Wait for DNS propagation (can take up to 48 hours, usually faster)

### Alternative: Use Squarespace Domain with External Hosting

1. In Squarespace, go to Settings → Domains → DNS Settings
2. Add the DNS records provided by Vercel/Netlify
3. Remove or keep existing Squarespace DNS records as needed

---

## Post-Deployment Checklist

- [ ] Test the site at your domain
- [ ] Verify all routes work (React Router)
- [ ] Check favicon is displaying
- [ ] Test on mobile devices
- [ ] Verify HTTPS is enabled (Vercel/Netlify do this automatically)
- [ ] Test 3D logo interaction
- [ ] Verify cursor effects work

---

## Quick Start (Recommended: Vercel)

```bash
# 1. Build the project locally (already done)
npm run build

# 2. Initialize git (if not already)
git init
git add .
git commit -m "Ready for deployment"

# 3. Push to GitHub
git remote add origin <your-repo-url>
git push -u origin main

# 4. Go to vercel.com and import your repo
# 5. Connect your Squarespace domain in Vercel settings
```

---

## Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript errors: `npm run lint`

### Routing Issues
- For Vercel/Netlify: Add `_redirects` file or configure rewrites
- For Vercel: Add `vercel.json` with rewrite rules

### Domain Not Working
- Wait for DNS propagation (up to 48 hours)
- Check DNS records are correct
- Verify SSL certificate is issued (automatic on Vercel/Netlify)

---

## Need Help?
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Squarespace DNS: https://support.squarespace.com/hc/en-us/articles/205813928

