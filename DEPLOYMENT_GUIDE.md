# Deployment Guide

## ✅ Changes Pushed to GitHub

Your code has been successfully pushed to: https://github.com/work6827/sungsimdang1

Commit: `a4b9999` - "feat: Add presentation updates for Dec 4/11"

---

## 🚀 Deploy to Vercel (Live Site)

You have two options to deploy the changes:

### Option 1: Automatic Deployment (Recommended)

If you have Vercel connected to your GitHub repository:

1. **Go to your Vercel dashboard:** https://vercel.com/dashboard
2. **Find your project** (sungsimdang-passport or similar name)
3. **Vercel should auto-deploy** within 1-2 minutes after the git push
4. **Check the "Deployments" tab** to see if it's building
5. **Wait for "Ready"** status - then your live site is updated!

**If auto-deploy is not set up:**
- Go to your Vercel project → Settings → Git
- Make sure the GitHub integration is connected
- Enable "Production Branch: main"

---

### Option 2: Manual Deployment via Vercel CLI

If automatic deployment doesn't work, deploy manually:

#### Step 1: Login to Vercel
```bash
npx vercel login
```
Follow the prompts to authenticate with your email or GitHub.

#### Step 2: Deploy to Production
```bash
cd "/Users/marchieto/Desktop/code/enterprise 4.0 practice 1/sungsimdang-passport"
npx vercel --prod
```

Answer the prompts:
- Link to existing project? **Yes**
- What's your project's name? (use the existing name)
- In which directory is your code located? **./** (default)

Wait for the deployment to complete. You'll get a URL like:
```
✅ Production: https://your-project.vercel.app
```

---

## 🔍 Verify the Deployment

Once deployed, check these changes on your live site:

### 1. Demo Mode Button
- Look for "Demo Mode" button (top right)
- Should show two scenario buttons side by side

### 2. Load Peak Scenario
- Click "Load Holiday Peak – Strawberry Siru"
- Clock should jump to Dec 11, 2024, 13:30
- Check if Strawberry Siru shows 18% availability

### 3. PREDICT Formula
- Navigate to: Operations → Demand Forecast
- Scroll down to see the green "PREDICT · BATCH CALCULATION" panel
- Should show formula with numbers filled in

### 4. Demo Script
- Navigate to: `/demo-script` in your browser
- Should show 10-step presentation guide

### 5. Assistant LLM Note
- Navigate to: Assistant (sidebar)
- Should see "Planned LLM Integration" panel at the top

---

## 📱 Check Your Live Site

Your live site URL should be something like:
- `https://sungsimdang1.vercel.app`
- `https://your-custom-domain.com`
- Or another Vercel-assigned URL

**To find your URL:**
1. Go to https://vercel.com/dashboard
2. Click on your project
3. The URL is at the top of the page

---

## 🐛 Troubleshooting

### "I don't see the changes on my live site"

**Check these:**

1. **Clear browser cache:**
   - Windows/Linux: `Ctrl + Shift + R`
   - Mac: `Cmd + Shift + R`
   - Or open in private/incognito window

2. **Verify git push succeeded:**
   ```bash
   cd "/Users/marchieto/Desktop/code/enterprise 4.0 practice 1/sungsimdang-passport"
   git log --oneline -1
   ```
   Should show: `a4b9999 feat: Add presentation updates for Dec 4/11`

3. **Check GitHub:**
   - Visit: https://github.com/work6827/sungsimdang1
   - Verify the latest commit is there
   - Check commit timestamp

4. **Check Vercel deployment status:**
   - Go to Vercel dashboard
   - Look at "Deployments" tab
   - Check if latest deployment failed or is still building

5. **Redeploy manually:**
   ```bash
   npx vercel --prod
   ```

### "Vercel login doesn't work"

Try these alternatives:
1. Use email verification: `npx vercel login`
2. Or use GitHub login on Vercel website, then try CLI again
3. Or deploy directly from Vercel dashboard:
   - Go to your project
   - Click "Redeploy" on the latest deployment
   - Select "Use existing Build Cache: No"

---

## 📊 What Changed in This Deployment

Your live site now has:

✅ **Peak scenario toggle** - Demo Mode → "Load Holiday Peak – Strawberry Siru"  
✅ **Updated dates** - December 2024 instead of November 2026  
✅ **PREDICT formula** - Operations → Demand Forecast → Interactive calculation  
✅ **LLM integration note** - Assistant page → Technical explanation  
✅ **SEE workflow** - Kitchen Tasks → Batch completion explanation  
✅ **Demo script** - `/demo-script` route → Full presentation guide  
✅ **Documentation** - `PRESENTATION_UPDATES.md` and `QUICK_START.md`  

---

## 🎯 Quick Test After Deployment

1. Open your live site in a **new incognito window**
2. Click "Demo Mode" (top right)
3. You should see **two scenario buttons** side by side
4. Click "Load Holiday Peak – Strawberry Siru"
5. Clock should change to **Dec 11, 2024, 13:30**
6. Navigate to Find → Strawberry Siru
7. Should show **~18% availability** (not 98%)

If you see these changes, your deployment is successful! 🎉

---

## 💡 Tips

- **Vercel deploys automatically** from GitHub if integration is set up
- **Deployment takes 1-2 minutes** typically
- **Check Vercel dashboard** for deployment status
- **Force reload** your browser after deployment: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- **Use incognito mode** to test without cache

---

## Need Help?

If deployment still doesn't work:

1. Share your Vercel project URL
2. Check Vercel deployment logs for errors
3. Verify GitHub integration is connected
4. Try manual deployment with `npx vercel --prod`

The code changes are confirmed working locally (build succeeded) and pushed to GitHub. The deployment step just needs Vercel authentication or auto-deploy setup.
