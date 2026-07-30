# Deployment Guide - Customer Segmentation AI

## Quick Deployment (Recommended: Vercel)

### 1. Deploy to Vercel (One-Click)

The easiest way to deploy:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project directory
vercel deploy
```

**Vercel Benefits:**
- Automatic Git integration
- CI/CD pipeline included
- Serverless functions ready
- Custom domains support
- SSL certificate included
- Global CDN

### 2. Deploy to Vercel with GitHub

**Step 1:** Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Customer Segmentation AI"
git remote add origin https://github.com/yourusername/customer-segmentation.git
git push -u origin main
```

**Step 2:** Connect to Vercel
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Select your GitHub repo
- Click Deploy

**Step 3:** Environment (if needed)
- No environment variables required for basic version
- Skip the environment setup unless customizing

## Alternative Deployments

### Docker Deployment

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile

# Copy application
COPY . .

# Build application
RUN pnpm build

# Expose port
EXPOSE 3000

# Start application
CMD ["pnpm", "start"]
```

**Build and Run:**
```bash
# Build image
docker build -t customer-segmentation:latest .

# Run container
docker run -p 3000:3000 customer-segmentation:latest

# Push to Docker Hub (if desired)
docker tag customer-segmentation:latest yourusername/customer-segmentation:latest
docker push yourusername/customer-segmentation:latest
```

### Railway Deployment

**Step 1:** Create Railway account at [railway.app](https://railway.app)

**Step 2:** Connect GitHub
- Click "New Project"
- Select "Deploy from GitHub"
- Select your repository

**Step 3:** Add Environment
- Let Railway auto-detect Node.js
- No environment variables needed

**Step 4:** Deploy
- Click Deploy
- Monitor build progress
- Get public URL

### Render Deployment

**Step 1:** Go to [render.com](https://render.com)

**Step 2:** Create Web Service
- Click "New +" > "Web Service"
- Connect GitHub repo
- Select repository

**Step 3:** Configure
```
Build Command: pnpm build
Start Command: pnpm start
Node Version: 18
```

**Step 4:** Deploy
- Click "Create Web Service"
- Wait for deployment
- Access via Render URL

### DigitalOcean Deployment

**Step 1:** Create App Platform project at [digitalocean.com](https://digitalocean.com)

**Step 2:** Connect Repository
- Click "Create" > "Apps"
- Select "GitHub" tab
- Authorize DigitalOcean
- Select repository

**Step 3:** Configure
```
Build Command: pnpm build
Run Command: pnpm start
Node Version: 18.x
```

**Step 4:** Deploy
- Review configuration
- Click "Create Resources"
- Monitor deployment

### AWS Deployment (Amplify)

**Step 1:** Setup AWS CLI
```bash
npm install -g @aws-amplify/cli
amplify configure
```

**Step 2:** Initialize Amplify
```bash
amplify init
```

**Step 3:** Deploy
```bash
amplify publish
```

**Step 4:** Monitor
- Check AWS Amplify Console
- Monitor build and deployment logs

## Environment Variables (Optional)

For enhanced deployments, add environment variables:

```bash
# .env.local (never commit)
NEXT_PUBLIC_APP_NAME=Customer Segmentation AI
NEXT_PUBLIC_APP_URL=https://yourdomain.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

Deploy example:

```bash
# On Vercel
vercel env add NEXT_PUBLIC_APP_NAME
vercel env add NEXT_PUBLIC_GA_ID
```

## Custom Domain Setup

### On Vercel
1. Go to Project Settings
2. Click "Domains"
3. Add your domain
4. Follow DNS configuration
5. Wait for SSL certificate (24-48 hours)

### On Railway/Render
1. Add custom domain in dashboard
2. Update DNS records
3. Wait for DNS propagation
4. SSL auto-provisioned

## Performance Optimization

### Before Deployment

**Step 1:** Build Optimization
```bash
pnpm build
# Check output for any warnings
# Should complete in < 10 seconds
```

**Step 2:** Bundle Analysis (optional)
```bash
npm install -g @next/bundle-analyzer
next build
```

**Step 3:** Performance Testing
```bash
# Lighthouse via Vercel Analytics
# Check Core Web Vitals after deployment
```

### Post-Deployment

**Step 1:** Verify Deployment
- Test all features work
- Check responsive design on mobile
- Verify file upload functionality
- Test CSV parsing

**Step 2:** Monitor Metrics
- Page load times
- Core Web Vitals
- Error rates
- User interactions

**Step 3:** Optimize if Needed
- Enable compression
- Optimize images
- Minimize CSS/JS
- Cache strategies

## Security Considerations

### Before Going Live

✅ **HTTPS Enabled**
- All deployments provide SSL by default
- Verify lock icon in browser

✅ **Environment Secrets**
- No API keys in code
- Use environment variables
- Never commit .env files

✅ **CORS Configuration**
- Allow appropriate origins
- Restrict if connecting to APIs
- Test cross-origin requests

✅ **Security Headers**
- Already configured in Next.js
- Verify X-Content-Type-Options
- Check Content-Security-Policy

### File Upload Security

Current implementation (safe):
- Client-side CSV file reading
- No file storage
- Immediate processing
- No persistence

For production with APIs:
- Validate file size (max 10MB)
- Verify file type
- Sanitize file names
- Scan for malware (if storing)

## Monitoring & Logging

### Vercel Dashboard
- Real-time metrics
- Error tracking
- Analytics integration
- Environment variables

### Railway Dashboard
- Build logs
- Runtime logs
- Deployment history
- Resource usage

### Self-Hosted (Docker)
```bash
# View logs
docker logs container-id

# Interactive logs
docker logs -f container-id
```

## Troubleshooting Deployment

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
pnpm install
pnpm build
```

### Environment Variables Not Loaded
```bash
# Verify variables are set
vercel env ls

# Check in Next.js app
console.log(process.env.NEXT_PUBLIC_VAR)
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 pnpm start
```

### Memory Issues
```bash
# Increase Node memory
NODE_OPTIONS=--max-old-space-size=4096 pnpm build
```

## Rollback Strategy

### Vercel
1. Go to Deployments tab
2. Click three dots on previous deployment
3. Click "Rollback"
4. Verify rollback complete

### GitHub/GitOps Approach
```bash
# Revert to previous commit
git revert HEAD
git push origin main
# Automatic redeploy triggered
```

### Docker
```bash
# Tag previous image
docker tag old-image:hash old-image:stable

# Deploy stable version
docker run -p 3000:3000 old-image:stable
```

## Production Checklist

Before going live:

- [ ] Application builds successfully
- [ ] No console errors or warnings
- [ ] All features tested manually
- [ ] Mobile responsive verified
- [ ] File upload tested
- [ ] Predictions generate correctly
- [ ] Export CSV works
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active
- [ ] Monitoring enabled
- [ ] Backup/rollback plan ready
- [ ] Analytics configured (optional)
- [ ] Error tracking setup (optional)

## Cost Estimates

### Free Tier Options
- **Vercel**: Free tier available
- **Railway**: $5/month starting
- **Render**: Free tier available
- **DigitalOcean**: $5-12/month
- **AWS Amplify**: $0.03/GB transferred

### Estimated Monthly
- Small deployment (< 1K users): $0-5
- Medium deployment (1K-10K users): $5-50
- Large deployment (10K+ users): $50+

## Scaling Strategies

### Initial (< 100 users)
- Standard hosting (Vercel free tier)
- No database needed
- Client-side processing
- CDN included

### Growing (100-1K users)
- Upgrade to paid tier
- Add backend API if needed
- Database for analytics
- Caching layer

### Large Scale (1K+ users)
- Multiple server regions
- Load balancing
- Database optimization
- Advanced monitoring
- API rate limiting

## Maintenance

### Regular Tasks

**Weekly:**
- Monitor error logs
- Check performance metrics
- Review user feedback

**Monthly:**
- Update dependencies
- Security audits
- Performance optimization
- Backup verification

**Quarterly:**
- Major version updates
- Architecture review
- Cost optimization
- Feature planning

## Support & Resources

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind Docs**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **GitHub Support**: [github.com/support](https://github.com/support)

---

**Ready to Deploy!**

Your Customer Segmentation AI application is production-ready and can be deployed in minutes to any of the platforms above. Choose Vercel for the easiest experience, or select another platform based on your specific needs.

**Latest Update**: 2026
