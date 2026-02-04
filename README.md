# 🗡️ Nightreign Boss Resolver

A React-based interactive tool to determine which Night 3 final boss you'll face in Nightreign based on your Night 1 and Night 2 boss encounters.

![Nightreign Boss Resolver](https://via.placeholder.com/800x400/0f172a/60a5fa?text=Nightreign+Boss+Resolver)

## ✨ Features

-   🎯 **Smart Filtering** - Dynamically filters possible final bosses based on your selections
-   🔍 **Interactive Boss Cards** - Expand to see all possible Night 1 & 2 paths
-   📊 **Real-time Statistics** - See how many bosses remain as you filter
-   🎨 **Modern UI** - Built with Tailwind CSS for a beautiful, responsive design
-   ⚡ **Fast & Lightweight** - React + Vite for instant development and optimized builds
-   🌐 **GitHub Pages Ready** - Automated deployment with GitHub Actions

## 🚀 Quick Start

### Prerequisites

-   Node.js 18+ installed
-   npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/nightreign-resolver.git
cd nightreign-resolver

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 📦 Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 🌐 Deployment to GitHub Pages

### Option 1: Automatic Deployment (Recommended)

This project includes a GitHub Actions workflow that automatically deploys to GitHub Pages on every push to `main`.

1. **Enable GitHub Pages in your repository:**

    - Go to **Settings** → **Pages**
    - Under **Source**, select **GitHub Actions**

2. **Update `vite.config.js`:**

    ```javascript
    base: '/your-repo-name/', // Change this to your repository name
    ```

3. **Push to GitHub:**

    ```bash
    git add .
    git commit -m "Initial commit"
    git push origin main
    ```

4. **Wait for deployment:**
    - GitHub Actions will automatically build and deploy
    - Your site will be available at `https://YOUR_USERNAME.github.io/nightreign-resolver/`

### Option 2: Manual Deployment

```bash
# Install gh-pages (if not already installed)
npm install -D gh-pages

# Deploy
npm run deploy
```

## 📁 Project Structure

```
nightreign-resolver/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment workflow
├── src/
│   ├── components/
│   │   ├── BossCard.jsx        # Expandable boss card component
│   │   ├── BossIcon.jsx        # Boss icon display component
│   │   ├── CustomSelect.jsx    # Custom dropdown selector
│   │   ├── ResultsPanel.jsx    # Results display panel
│   │   └── StatsPanel.jsx      # Statistics display
│   ├── data/
│   │   ├── bosses.js           # Enumerated boss constants
│   │   └── finalBosses.js      # Final boss mappings
│   ├── lib/
│   │   └── solver.js           # Boss resolution logic
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles + Tailwind
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── README.md                   # This file
```

## 🛠️ Tech Stack

-   **React 18** - UI framework
-   **Vite** - Build tool and dev server
-   **Tailwind CSS** - Utility-first CSS framework
-   **GitHub Pages** - Free hosting
-   **GitHub Actions** - CI/CD automation

## 🎮 How to Use

1. **Select a Night 1 Boss** - Choose which boss you encountered on Night 1
2. **Select a Night 2 Boss** - Choose which boss you encountered on Night 2
3. **View Possible Bosses** - See which Night 3 final bosses are still possible
4. **Expand for Details** - Click any boss card to see all paths leading to it
5. **Test Paths** - Click boss tags within expanded cards to test specific combinations

## 📊 Boss Data

The project includes complete data for:

-   **8 Final Bosses** (Night 3)
-   **14 Unique Night 1 Bosses**
-   **13 Unique Night 2 Bosses**

All boss names are enumerated to prevent typos and ensure consistency.

## 🔧 Configuration

### Changing Repository Name

If you rename your repository, update `vite.config.js`:

```javascript
export default defineConfig({
    plugins: [react()],
    base: '/new-repo-name/', // Update this
});
```

### Custom Domain

To use a custom domain:

1. Add a `CNAME` file to the `public/` folder with your domain
2. Configure your domain's DNS settings
3. Enable custom domain in GitHub Pages settings

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Adding New Bosses

To add new bosses to the data:

1. **Add to boss enums** in `src/data/bosses.js`:

    ```javascript
    export const NIGHT1_BOSSES = {
        // ... existing bosses
        NEW_BOSS: 'New Boss Name',
    };
    ```

2. **Update final boss mappings** in `src/data/finalBosses.js`:
    ```javascript
    {
      id: 'NEW_FINAL_BOSS',
      name: 'New Final Boss',
      icon: '🎯',
      night1: [NIGHT1_BOSSES.NEW_BOSS],
      night2: [NIGHT2_BOSSES.SOME_BOSS],
    }
    ```

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

-   Game data from Nightreign
-   Built with modern web technologies
-   Deployed on GitHub Pages

## 📧 Contact

Minky - [@minkylg2d](https://x.com/minkylg2d)

Project Link: [https://github.com/huutinhlg2d/NightReignHiddenBossResolver](https://github.com/huutinhlg2d/NightReignHiddenBossResolver)

---

Made with ⚔️ by the Nightreign community
