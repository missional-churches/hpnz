# Hamilton Pentecostal Church (HPC NZ)

Website for Hamilton Pentecostal Church, New Zealand.

## Getting Started with Google Antigravity & GitHub

Follow these steps to set up the project on a new computer—no coding experience required:

### 1. Download & Install Google Antigravity
1. Download **Google Antigravity** from the official website (`https://antigravity.google`) and install it.
2. Open Antigravity and sign in with your Google account.

### 2. Install Git & Node.js (if not already installed)
You can ask Antigravity to install them for you, or install them manually:
- **Git**: Download from [git-scm.com](https://git-scm.com/)
- **Node.js (LTS)** (includes `npm`): Download from [nodejs.org](https://nodejs.org/)

### 3. Clone the Repository & Open the Workspace
1. Open a new chat in Antigravity and ask it to clone the repository:
   > *"Clone `https://github.com/missional-churches/hpnz.git` and install the dependencies."*
   Or run in a terminal:
   ```bash
   git clone https://github.com/missional-churches/hpnz.git
   cd hpnz
   npm install
   ```
   *(On Windows PowerShell, use `npm.cmd install` if `npm` is blocked by execution policy.)*
2. Set the cloned `hpnz` folder as your **active workspace** in Antigravity.

### 4. Set Up GitHub & Push Changes
1. The first time you save and push changes, Git will ask for your name and email:
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "your-email@example.com"
   ```
2. When you run `git push` (or ask Antigravity to *"save and push"*), a **GitHub sign-in window** will open in your browser—click **Authorize** to connect your GitHub account.

### 5. Preview the Website Locally
Ask Antigravity to *"preview the site"* or run:
```bash
npm run dev
```
Then open the local URL shown in the terminal (for example `http://localhost:5173/`).

---

## Template Notes (React + TypeScript + Vite)

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
