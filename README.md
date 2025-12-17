## Hiten Gupta – Portfolio

Modern single-page portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

### 1. Install & run locally

```bash
cd /Users/hitengupta/resume_portfolio
npm install
npm run dev
```

Then open the printed localhost URL (default `http://localhost:5173`).

### 2. Customize your content

All resume data is centralized in `src/data.ts`:

- **`personalInfo`**: name, title, location, email, profiles.
- **`summary`**: short “about” paragraph.
- **`experience`**: list of roles, companies, and bullet highlights.
- **`projects`**: portfolio projects with tech stack and links.
- **`skills`**: grouped skills (languages, frontend, backend, etc.).
- **`education`** and **`achievements`**.

Replace the placeholder text with details from your actual resume.

### 3. Build for production

```bash
npm run build
npm run preview   # optional local preview of production build
```

This generates a static site in the `dist` folder.

### 4. Deploy

Because this is a plain Vite SPA, you can deploy the `dist` folder to:

- **Vercel**: create a new project, select this folder, set `npm run build` as build command and `dist` as output.
- **Netlify**: drag-and-drop the `dist` folder or connect the repo (`npm run build`, publish directory `dist`).
- **GitHub Pages**: push the repo and use any static hosting flow (e.g. GitHub Actions to publish `dist`).


