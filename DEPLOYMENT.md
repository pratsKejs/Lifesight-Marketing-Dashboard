# Netlify Deployment Guide

This guide will help you deploy the Lifesight Marketing Dashboard to Netlify.

## Prerequisites

- A Netlify account (sign up at https://www.netlify.com)
- Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Methods

### Method 1: Deploy via Netlify UI (Recommended)

1. **Push your code to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider (GitHub/GitLab/Bitbucket)
   - Select your repository

3. **Configure Build Settings**
   Netlify will auto-detect these settings from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** (Netlify will use the latest LTS)

4. **Deploy**
   - Click "Deploy site"
   - Wait for the build to complete
   - Your site will be live at `https://your-site-name.netlify.app`

### Method 2: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize and Deploy**
   ```bash
   cd lifesight-interview
   netlify init
   ```
   - Follow the prompts to create a new site or link to existing
   - Choose "dist" as the publish directory
   - Choose "npm run build" as the build command

4. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Method 3: Drag and Drop

1. **Build the project locally**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to https://app.netlify.com/drop
   - Drag and drop the `dist` folder
   - Your site will be live immediately

## Environment Variables (if needed)

If you need to set environment variables:
1. Go to Site settings → Environment variables
2. Add your variables
3. Redeploy the site

## Custom Domain

To add a custom domain:
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS configuration instructions

## Build Settings Summary

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 18.x or higher (auto-detected)

## Troubleshooting

### Build Fails
- Check the build logs in Netlify dashboard
- Ensure all dependencies are in `package.json`
- Verify Node version compatibility

### 404 Errors on Routes
- The `netlify.toml` includes redirect rules for SPA routing
- If issues persist, check the redirect configuration

### Large Bundle Size
- The build may show warnings about large chunks
- This is normal for this project due to the large dataset
- Consider code splitting for production optimization

## Post-Deployment

After deployment:
1. Test all functionality
2. Verify the dashboard loads correctly
3. Check that filters and sorting work
4. Test the chart rendering
5. Verify responsive design on mobile

## Continuous Deployment

Netlify automatically deploys when you push to your main branch. To disable:
- Go to Site settings → Build & deploy → Continuous Deployment
- Configure your preferences

