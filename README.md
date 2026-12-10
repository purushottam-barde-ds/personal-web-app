# Purushottam Barde: Personal Profile

A single-page personal profile site for a Senior Data Scientist working in Generative AI. It is a static React app with a dark theme, built with Vite and deployed on Vercel.

## Features

- **Sections:** Hero, About, Projects, Technical Skills, Education, Interests, Gallery, and Contact Me
- **Navigation:** a fixed numbered menu, with a slide-in menu on phones
- **Hero:** a typed designation, a portrait, and "View Projects" and "Connect on LinkedIn" buttons
- **Contact Me:** Call (opens the phone's dialler), LinkedIn, and YouTube icons
- **Effects:** a twinkling starfield, mouse-reactive particles behind the hero, scroll-reveal sections, and hover lift. All effects are disabled for visitors who prefer reduced motion
- **Layout:** responsive from 320px to large desktops
- **Accessibility:** a Lighthouse accessibility score of 100
- **Content:** all text lives in a single file and is checked when the site is built

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19 with TypeScript |
| Build | Vite |
| Styling | Tailwind CSS v4 |
| Animation | `motion` (Framer Motion) and `typewriter-effect` |
| Icons | `simple-icons` (brand logos) and `lucide-react` (outline icons) |
| Images | `sharp` (development only, converts photos to WebP) |
| Hosting | Vercel (static site) |

## Requirements

- Node.js 22 LTS or newer
- npm

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Type-checks, validates the profile content, and builds to `dist/` |
| `npm run preview` | Serves the production build locally (http://localhost:4173) |
| `npm run images` | Converts the original photos to compressed WebP files in `public/images/` (see [Images](#images)) |

## Editing the content

All page content is in **`src/data/profile.ts`**, so you don't need to change any components. Edit the file, then run `npm run build` to check it.

When you build, the site checks that:
- `name`, `designation`, `city`, `country`, and `bio` are present and not empty
- the LinkedIn and YouTube links are `https` URLs on the correct domains
- the contact phone is in international format (for example `+919876543210`)

If any of these checks fail, the build stops and shows a clear message.

Optional fields such as `projects`, `skills`, `gallery`, and `contactPhone` can be removed. The matching section and menu item then disappear, and the remaining sections are renumbered.

## Images

The site uses the ready-made files in `public/images/`: `portrait.webp` and `gallery-*.webp`.

To replace a photo:

1. Put the originals in `Portrait/portrait.png` and in `Gallary/` (the file names are listed in `scripts/optimize-images.mjs`).
2. Run `npm run images`. It resizes each photo, compresses it to 200 KB or less, and removes metadata such as GPS location.
3. Update the `width` and `height` values in `profile.ts` if the image dimensions changed.

The `Portrait/`, `Gallary/`, and `Linkedin screen shots/` folders are listed in `.gitignore` and must never be committed.

## Project structure

```
src/
  App.tsx              page layout, section order, and menu numbering
  data/
    profile.ts         all page content (edit this)
    types.ts           Profile type
    validate.ts        content checks run during the build
  components/          one component per section, plus shared parts
                       (Navbar, Loader, Starfield, HeroParticles, icons, and so on)
public/images/         compressed WebP photos
scripts/               image conversion script
openspec/              specifications and archived change history
```

## Deploying to Vercel

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New → Project**, then import the repository.
3. Keep the detected settings: Framework **Vite**, Build Command `npm run build`, Output Directory `dist`. No environment variables are needed.
4. Click **Deploy**.

Every push to `main` deploys automatically, and pull requests get a preview link.

> If `package-lock.json` contains download links for a private package registry (a company server, for example), delete it and run `npm install` again before pushing. Otherwise Vercel cannot download the packages.

## Privacy

`profile.ts` holds personal details that are published on the site, and some fields (such as hometown and date of birth) are kept in the file but not displayed. The rules for what may and may not be published are in `openspec/specs/profile-content/spec.md`. Keeping the GitHub repository private is recommended.
