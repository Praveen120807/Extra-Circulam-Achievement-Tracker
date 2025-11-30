# Student Extracurricular Achievements Tracker

Front-end only React app to manage student extracurricular achievements. Uses localStorage for persistence (no backend).

Features
- Admin and Student accounts (stored in localStorage)
- Admin dashboard: add, edit, delete achievements; view summary
- Student dashboard: view and add personal achievements
- Session persists in localStorage

Seeded admin: username `admin`, password `admin123` (created on first admin page access)

Run locally

```powershell
cd 'c:\Users\GPrav\Music\Project\klu'
npm install
npm run dev
```

Open the URL shown by Vite (usually http://localhost:5173)

Notes
- All data keys: `sea_users`, `sea_achievements`, `sea_session` in localStorage
- If you want Tailwind or other CSS frameworks instead of styled-components, I can convert the styles.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
