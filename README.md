# ARICT Cyberpunk Website

This project is a React + Vite website built from your provided design references and includes:

- Multi-section cyberpunk UI for Home, Achievement, Events, About Us, For You, and Contact
- Smooth transitions and motion effects on load and hover
- A Three.js animated 3D background layer
- Responsive layout for desktop and mobile

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Production output is generated in `dist/`.

## Deploy To GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Push your code to the `main` branch.
2. In GitHub, open `Settings -> Pages`.
3. Set `Source` to `GitHub Actions`.
4. The workflow will build and deploy the site automatically on every push to `main`.

## Tech Stack

- React
- Vite
- Three.js
