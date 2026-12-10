# Mohit Kumar — Engineering Portfolio

Personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons**.

## Features

- **Interactive Developer Shell & Code Preview**: Run `whoami`, `projects`, `skills`, `contact`, or inspect a deterministic RAG + guardrail code snippet in the hero console.
- **Featured Systems & Architecture Modal**: Filterable project cards with custom vector schematics and an interactive 4-stage execution pipeline breakdown modal.
- **Interactive Skills Matrix**: Click any mapped skill to filter matching projects.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Jump to sections, inspect project architectures, toggle Dark/Light theme, or copy email.
- **Printable ATS Resume Modal**: Built-in print/PDF-ready resume view.

## Quick Customization

All profile details, project summaries, architecture pipelines, and external links live in [`src/data/portfolio.js`](./src/data/portfolio.js).

Update the `links` object on each project in `PROJECTS` with your exact GitHub repository and live demo URLs.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
