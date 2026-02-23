# Deployment Guide for Foreign Brands China Guide

## Prerequisites

1. **GitHub Account**: Free account at [github.com](https://github.com)
2. **Vercel Account**: Free account at [vercel.com](https://vercel.com)
3. **Google AdSense Account**: For monetization (optional but recommended)

## Step 1: Fork This Repository

1. Go to your GitHub repository containing this project
2. Click "Fork" to create your own copy

## Step 2: Set Up Vercel Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your forked GitHub repository
4. Configure project settings:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `.next`
5. Deploy!

## Step 3: Configure Environment Variables (Optional)

For enhanced functionality, you can add environment variables in Vercel:
- `GOOGLE_ANALYTICS_ID`: For analytics tracking
- `ADSENSE_CLIENT_ID`: For Google AdSense integration

## Step 4: Set Up Automated Content Updates

1. In your GitHub repository, go to Settings > Secrets and variables > Actions
2. Add the following secrets:
   - `VERCEL_TOKEN`: Get from Vercel Account Settings > Tokens
   - `VERCEL_ORG_ID`: Your Vercel organization ID
   - `VERCEL_PROJECT_ID`: Your Vercel project ID

This enables automatic deployment on code changes and scheduled content updates.

## Step 5: Monetization Setup

### Google AdSense Integration
1. Sign up for [Google AdSense](https://adsense.google.com)
2. Once approved, get your AdSense client ID
3. In Vercel project settings, add environment variable:
   - Key: `NEXT_PUBLIC_ADSENSE_CLIENT_ID`
   - Value: Your AdSense client ID (e.g., `ca-pub-1234567890123456`)

The website will automatically display AdSense ads in designated areas.

### Affiliate Marketing
The site includes placeholder sections for affiliate links. You can manually update content files to include your affiliate links for:
- Logistics providers
- Payment processors  
- Localization services
- Marketing agencies

## Step 6: Custom Domain (Optional)

1. Purchase a domain from any registrar (e.g., Namecheap, GoDaddy)
2. In Vercel project settings, add your custom domain
3. Follow Vercel's DNS configuration instructions
4. Enable automatic HTTPS (provided by Vercel)

## Maintenance Requirements

### Minimal Ongoing Tasks
- **Monthly**: Check AdSense earnings and optimize ad placement
- **Quarterly**: Review and update affiliate partnerships
- **As needed**: Respond to user inquiries (if you enable contact forms)

### Fully Automated Features
- **Daily**: Website deployment and uptime monitoring
- **Weekly**: Content freshness checks and updates
- **Real-time**: SEO optimization and performance monitoring

## Expected Timeline

- **Setup time**: 30-60 minutes
- **First traffic**: Within 1-2 weeks of launch
- **Monetization**: AdSense approval typically takes 1-2 weeks
- **Significant traffic**: 3-6 months with consistent SEO performance

## Support and Troubleshooting

If you encounter issues during deployment:
1. Check Vercel deployment logs for error messages
2. Ensure all dependencies are correctly installed
3. Verify GitHub repository permissions
4. Contact Vercel support for platform-specific issues

## Cost Structure

- **GitHub**: Free
- **Vercel**: Free tier includes custom domains, SSL, and generous bandwidth
- **Domain**: ~$10-15/year (optional)
- **AdSense**: Free to join, pays you for ad revenue

Total monthly cost: **$0-2** (excluding optional domain)

---

This deployment guide is designed for non-technical users. The entire process requires no coding knowledge and minimal ongoing maintenance.