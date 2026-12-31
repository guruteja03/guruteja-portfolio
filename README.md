# Vedulla Guruteja — Portfolio

Personal portfolio website built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Run Locally in VS Code

1. **Extract** this zip folder and open the `portfolio` folder in **VS Code**.
2. Make sure **Node.js** (v18 or newer) is installed:
   ```bash
   node -v
   ```
3. Open the VS Code integrated terminal (`` Ctrl + ` `` or `Terminal → New Terminal`) and install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Useful Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Starts local dev server with hot reload |
| `npm run build` | Creates production build in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` code quality checks |

## Project Structure

```text
portfolio/
├── public/
│   └── Vedulla_Guruteja_Resume.pdf   # Downloadable resume PDF
├── src/
│   ├── assets/
│   │   └── portrait-bw.png           # Refined B&W studio portrait cutout
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── TargetIcon.jsx
│   │   ├── SocialLinks.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ContactSection.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js          # Centralized resume/project content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Updating Content

- Edit [src/data/portfolioData.js](src/data/portfolioData.js) to update individual GitHub repository links, summary text, projects, skills, certifications, or contact info.
- Replace `public/Vedulla_Guruteja_Resume.pdf` whenever you upload a newer resume.
