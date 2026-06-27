# Ritual Agent Checker - Deployment Guide

## GitHub Setup

1. **Create a GitHub Repository**
   - Go to https://github.com/new
   - Name: `ritualnetagentchecker`
   - Make it public
   - Click "Create repository"

2. **Initialize Git and Push**
   ```bash
   cd /home/ubuntu/ritual-agent-rank-search
   git init
   git add .
   git commit -m "Initial commit: Ritual Agent Checker"
   git branch -m main
   git remote add origin https://github.com/YOUR_USERNAME/ritualnetagentchecker.git
   git push -u origin main
   ```

## Vercel Deployment

1. **Connect GitHub to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Select "Import Git Repository"
   - Paste: `https://github.com/YOUR_USERNAME/ritualnetagentchecker.git`
   - Click "Import"

2. **Configure Project**
   - Framework: Select "Vite"
   - Root Directory: `./`
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
   - Click "Deploy"

3. **Set Custom Domain** (Optional)
   - After deployment, go to Project Settings → Domains
   - Add custom domain or use the auto-generated `ritualnetagentchecker.vercel.app`

## GitHub OAuth for Auto-Deployment

To enable automatic deployments when you push to GitHub:

1. Vercel automatically watches your GitHub repository
2. Every push to `main` branch triggers a new deployment
3. No additional configuration needed!

## Environment Variables

No environment variables required - all data is bundled locally.

## Data Updates

To update agent data:

1. Re-run the agent data generation script
2. Commit and push to GitHub
3. Vercel automatically redeploys

---

**Your app will be live at:** `https://ritualnetagentchecker.vercel.app`
