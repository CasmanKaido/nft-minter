# Deployment Guide

## Vercel Deployment

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - \NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID\
4. Deploy

## Environment Setup

Create \.env.local\:
\\\
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-project-id
\\\

## Build Commands

- Development: \
pm run dev\
- Production build: \
pm run build\
- Start production: \
pm start\

## Performance Optimization

- Enable caching
- Optimize images
- Use CDN for static assets
- Enable compression
