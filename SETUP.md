# 🚀 Setup & Deployment Guide

Complete step-by-step guide to get your Nightreign Boss Resolver up and running.

## 📋 Prerequisites

Before you begin, ensure you have:

-   ✅ Node.js 18 or higher ([Download here](https://nodejs.org/))
-   ✅ Git ([Download here](https://git-scm.com/))
-   ✅ A GitHub account ([Sign up](https://github.com/join))
-   ✅ A code editor (VS Code recommended)

## 🏁 Step 1: Initial Setup

### 1.1 Navigate to Your Project

```bash
cd nightreign-resolver
```

### 1.2 Install Dependencies

```bash
npm install
```

This will install:

-   React & React DOM
-   Vite (build tool)
-   Tailwind CSS (styling)
-   All development dependencies

**Expected output:**

```
added 200+ packages in 30s
```

### 1.3 Test Development Server

```bash
npm run dev
```

**Expected output:**

```
VITE v5.x.x  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

Open [http://localhost:5173/nightreign-resolver/](http://localhost:5173/nightreign-resolver/) in your browser.

**✅ Success:** You should see the Nightreign Boss Resolver interface!

---

## 🌐 Step 2: GitHub Repository Setup

### 2.1 Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `nightreign-resolver` (or your choice)
3. Set to **Public**
4. **Don't** initialize with README (we already have one)
5. Click **Create repository**

### 2.2 Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit: React + Tailwind migration"
```

### 2.3 Connect to GitHub

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/nightreign-resolver.git
git branch -M main
git push -u origin main
```

---

## ⚙️ Step 3: Configure for GitHub Pages

### 3.1 Update vite.config.js

Open `vite.config.js` and update the `base` path:

```javascript
export default defineConfig({
    plugins: [react()],
    base: '/nightreign-resolver/', // ← Use YOUR repository name
});
```

**⚠️ Important:** The `base` path must match your repository name exactly!

### 3.2 Commit the Change

```bash
git add vite.config.js
git commit -m "Configure base path for GitHub Pages"
git push
```

---

## 🚀 Step 4: Enable GitHub Pages

### 4.1 Enable Pages in Repository Settings

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** in the left sidebar
4. Under **Source**, select **GitHub Actions**
5. Click **Save**

### 4.2 Trigger Deployment

The GitHub Actions workflow will automatically run when you push to `main`.

**Check deployment status:**

1. Go to **Actions** tab in your repository
2. You should see a workflow running called "Deploy to GitHub Pages"
3. Wait 2-3 minutes for completion

### 4.3 Access Your Site

Once deployed, your site will be available at:

```
https://YOUR_USERNAME.github.io/nightreign-resolver/
```

**🎉 Congratulations!** Your app is now live!

---

## 🔄 Step 5: Making Updates

### 5.1 Development Workflow

```bash
# 1. Start dev server
npm run dev

# 2. Make your changes in src/

# 3. Test locally
# Open http://localhost:5173/nightreign-resolver/

# 4. Build to verify
npm run build
npm run preview

# 5. Commit and push
git add .
git commit -m "Your change description"
git push
```

**Automatic deployment:** GitHub Actions will rebuild and deploy automatically!

---

## 🛠️ Step 6: Customization

### 6.1 Update Boss Data

Edit `src/data/bosses.js` and `src/data/finalBosses.js`:

```javascript
// src/data/bosses.js
export const NIGHT1_BOSSES = {
  // Add new boss
  NEW_BOSS: 'New Boss Name',
};

// src/data/finalBosses.js
{
  id: 'NEW_FINAL_BOSS',
  name: 'New Final Boss',
  icon: '🆕',
  night1: [NIGHT1_BOSSES.NEW_BOSS],
  night2: [NIGHT2_BOSSES.SOME_BOSS],
}
```

### 6.2 Customize Styling

Tailwind CSS is configured in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      // Add custom colors
      'brand': '#60a5fa',
    },
  },
},
```

### 6.3 Change Color Scheme

Edit `src/index.css` or update Tailwind classes in components.

---

## 🐛 Troubleshooting

### Issue: "404 Not Found" on GitHub Pages

**Solution:**

-   Check that `base` in `vite.config.js` matches your repo name exactly
-   Ensure GitHub Pages is enabled with **GitHub Actions** as source
-   Wait a few minutes after deployment

### Issue: Styles not loading

**Solution:**

```bash
npm run build
# Check dist/assets/ folder contains CSS files
```

### Issue: Components not updating

**Solution:**

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: Build fails

**Solution:**

```bash
# Check for errors
npm run build

# Common fixes:
# 1. Update dependencies
npm update

# 2. Check Node version
node --version  # Should be 18+
```

---

## 📚 Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Create production build
npm run preview          # Preview production build locally

# Deployment
npm run deploy           # Manual deploy to gh-pages branch
git push                 # Auto-deploy via GitHub Actions

# Maintenance
npm install              # Install dependencies
npm update               # Update dependencies
npm run lint             # Check code quality
```

---

## 🎯 Next Steps

Now that your app is deployed, you can:

1. ✅ Share the link with friends
2. ✅ Customize the design and colors
3. ✅ Add more boss data as game updates
4. ✅ Add new features (filters, search, etc.)
5. ✅ Set up a custom domain (optional)

---

## 💡 Pro Tips

### Use GitHub Desktop (Easier than command line)

-   Download: [desktop.github.com](https://desktop.github.com/)
-   Visual interface for commits and pushes

### VS Code Extensions

-   **ES7+ React/Redux/React-Native snippets** - Code snippets
-   **Tailwind CSS IntelliSense** - Autocomplete for Tailwind
-   **Prettier** - Code formatting

### Local HTTPS for Testing

```bash
npm run dev -- --host --https
```

---

## 📞 Get Help

-   **GitHub Issues:** Report bugs or request features
-   **Discussions:** Ask questions in GitHub Discussions
-   **Vite Docs:** [vitejs.dev](https://vitejs.dev/)
-   **React Docs:** [react.dev](https://react.dev/)
-   **Tailwind Docs:** [tailwindcss.com](https://tailwindcss.com/)

---

**Happy coding! 🚀**
