# Frontend Wizards - Stage 1b: Profile Card

A responsive profile card component built with semantic HTML, CSS, and vanilla TypeScript.

Live URL: https://frontend-wizards-stage-1b.vercel.app/

## What it does

Displays a profile card with name, bio, avatar, social links, hobbies, and dislikes. Shows the current epoch time in milliseconds, updating every second.

## Implementation notes

- Semantic HTML throughout: article for the card root, figure for the avatar, nav for social links, section with ul/li for hobbies and dislikes.
- Social links open in a new tab with rel="noopener noreferrer".
- Epoch time updates via setInterval at 1000ms and uses aria-live="polite" for screen reader announcements.
- Responsive layout: stacks vertically on mobile (under 480px), side-by-side avatar and content on wider screens.
- Stone color palette for a clean, understated look.

## Stack

- HTML, CSS, vanilla TypeScript
- Vite for dev server and bundling
- No frameworks, no Tailwind

## Local development

```
npm install
npm run dev
```

Build for production:

```
npm run build
npm run preview
```
