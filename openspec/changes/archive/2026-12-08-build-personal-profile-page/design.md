## Context

The repository contains only OpenSpec configuration. There is no application code or existing tooling. The deployment model follows the reference site (https://new-portfolio-taupe-five-31.vercel.app/): a client-rendered React single-page app built to static files and served by Vercel. That site uses Create React App, which is deprecated. Requirements are defined in `specs/profile-page` and `specs/profile-content`.

## Goals / Non-Goals

**Goals:**
- A static build with no server runtime, deployed automatically to Vercel when changes are pushed to GitHub.
- All content edits happen in a single data file.
- Content mistakes, such as a missing required field or an invalid social URL, are caught at build time rather than in production.

**Non-Goals:**
- CMS, admin UI, or runtime content editing.
- Contact form, blog, analytics, dark mode toggle, or embedded YouTube videos.
- A light theme, a resume download, or rotating roles in the typed designation.
- Copying the reference site's source code, images, monogram, or text. Only its visual style is reimplemented.
- Gallery lightbox, carousel, or captions beyond alt text.
- Server-side rendering or multi-page routing.

## Decisions

### React + Vite instead of Create React App or Next.js
This matches the reference site's React SPA model and avoids CRA, which is deprecated. Vercel detects Vite automatically, runs `npm run build`, and serves the `dist/` folder.
- *Alternative: Next.js* gives better SEO through pre-rendering, but its server features are unnecessary for one static page and add complexity.
- *Alternative: plain HTML/CSS* is simpler, but it doesn't match the requested reference stack and makes content-driven sections repetitive.

### TypeScript with a typed profile data module
Content lives in `src/data/profile.ts` and is typed by a `Profile` interface. The type checker enforces required fields during `npm run build`, because the build runs `tsc` before `vite build`. A small validation function runs at build time to check that values are non-empty and to enforce the social URL rules. If validation fails, the build fails.
- *Alternative: JSON plus a JSON Schema* also works, but it adds a validator dependency and gives weaker editor feedback.

### Tailwind CSS for styling
Tailwind supports fast, consistent responsive layout without a custom CSS architecture. Contrast-safe colour tokens are defined once in the Tailwind theme.
- *Alternative: CSS modules* would require more hand-written breakpoints and spacing scales.

### One component per section, rendered from data
The `App` component composes `Hero`, `About`, `Projects`, `Skills`, `Education`, `Interests`, `Gallery`, and `Footer`. Each section receives its slice of the profile data and returns `null` when that slice is empty. This keeps the spec's omission rules in one place for each section.

### Shared `SocialLinks` component
The footer and the fixed side rail both use one `SocialLinks` component, which applies `target="_blank"`, `rel="noopener noreferrer"`, and an `aria-label` consistently. The icons are inline SVGs, so no icon library is needed.

### Skill chips: SVG icons instead of emoji
Each skill in the data file carries an icon key, and a `SkillChip` component renders the icon and the label. Brand logos come from Simple Icons, or Devicon where Simple Icons lacks one. Concepts without a logo (RAG, LoRA, Embeddings, and so on) use Lucide outline icons. Only the icons actually used are imported, so the bundle stays small. Icons are marked `aria-hidden`, so the label is the chip's accessible name.
- *Alternative: emoji* render differently on Windows, Android, and iOS, and most of these tools have no matching emoji.
- If a brand logo is unavailable (for example Google ADK, MCP, or AWS), the matching Lucide icon is used instead.

### Fonts and assets
Body text uses Inter, loaded from Google Fonts with `display=swap`. The navigation, section headings, labels, and the monogram use the system monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`), as the reference does. Playfair Display is no longer used.

### Visual style modelled on the reference portfolio
Analysis of the reference site's public bundle showed Create React App, Tailwind, Framer Motion (`whileInView`, `whileHover`), `typewriter-effect`, and two canvases: a fixed starfield and a mouse-reactive hero layer. The style is reproduced with Tailwind theme tokens and our own components; none of the reference's code or assets are reused.
- **Palette:** background `#000000`, surface `#0a0a0a`, body text slate `#8892B0` (about 6.5:1 on black), headings and name light slate `#CCD6F6`, accent mint `#64FFDA`. Cards use a 1px mint border at 20% opacity and 12px rounded corners.
- **Navigation:** fixed top bar with numbered monospace links (mint number, slate label). Below 768px wide, a right-hand slide-in drawer opens from a menu button. Sections use `scroll-margin-top` so the fixed bar does not cover headings.
- **Side rail:** at 768px wide and above, a fixed vertical rail at the bottom left holds the LinkedIn and YouTube icons above a thin vertical line.
- **Hero:** mint monospace "Hi, I am", large light-slate name, "I'm a" plus the typed designation, the quote, a filled mint "View Projects" button, and an outlined "Connect on LinkedIn" button. The round portrait has a soft mint glow ring.
- **Section headings:** monospace, with a mint number prefix and a thin rule after the title (for example, "02. Projects ——").
- **Skills:** each group is a bordered panel, and each skill is a square-ish tile with its icon above the label. Brand logos whose colour is too dark for a black background (GitHub, LangChain, MCP, and Google ADK in mono) are drawn in light slate. The others keep their brand colour.
- *Alternative: copy the reference's Create React App build.* CRA is deprecated, and the current Vite setup already matches the reference's runtime model.

### Motion with `motion` (Framer Motion) and `typewriter-effect`
These are the same libraries the reference uses. Sections are wrapped in a `Reveal` component (`whileInView`, fade and 24px rise, once). Cards and tiles use `whileHover` to lift 4px with a mint shadow. `useReducedMotion()` turns every animation off. The designation is typed once with `typewriter-effect`. The animated element is `aria-hidden`, and a visually hidden copy of "Senior Data Scientist" provides the accessible text. With reduced motion, the plain text is shown instead. Content starts visible in the server-rendered HTML, so it stays readable if JavaScript or animation fails.
- *Alternative: CSS-only animations* would avoid two dependencies but would not match the reference's spring timing or its in-view triggers as closely.

### Background canvases (own implementation)
One fixed full-page canvas draws about 120 twinkling stars, with fewer on small screens. One absolute canvas behind the hero draws about 60 particles that drift and are pushed away from the cursor. Both canvases are `aria-hidden` with `pointer-events: none`, scale for device pixel ratio, pause on `visibilitychange`, and are not mounted when reduced motion is preferred. They are drawn with plain `requestAnimationFrame` and no particle library.

### Loading screen
A full-screen black overlay with a mint "PB" monogram (monospace, pulsing ring) fades out at the earlier of the window `load` event and 1 second. It is not rendered when reduced motion is preferred. The page markup underneath is always present, so crawlers and assistive technology are not blocked.

### Image pipeline
A one-time development script uses `sharp` to convert the source photos to WebP in `public/images/`. The portrait is resized to about 800px wide and the gallery photos to about 1000px wide, each targeting 200 KB or less. `sharp` strips EXIF metadata by default. Images are rendered with explicit `width` and `height`. Gallery images use `loading="lazy"`. The tall mountain photo uses `object-fit: cover` with `object-position: top` so the subject stays in frame.

### Repository hygiene
`.gitignore` excludes `Gallary/`, `Linkedin screen shots/`, `node_modules/`, and `dist/`. The screenshots show the current employer and other private details, so they must never be committed.

### Deployment
The GitHub repository is connected to a Vercel project, which uses the Vite framework preset. Pushes to `main` deploy to production, and pull requests get preview URLs. No environment variables or secrets are needed.

## Risks / Trade-offs

- [Client-rendered SPA gives weaker SEO and link previews] → Put a static `<title>`, meta description, and Open Graph tags in `index.html`.
- [Personal data could be committed to a public repository] → The privacy rules in `specs/profile-content` limit the content, and `.gitignore` excludes the source folders. Review `profile.ts` and `git status` before every push.
- [Google Fonts is an external dependency and a minor privacy concern] → Self-host the fonts later if needed. The layout already works with system font fallbacks.
- [A published date of birth and phone number can be scraped and used for spam or identity-fraud attempts] → This is an accepted choice by the page owner. The street address stays private, and the details can be removed from `profile.ts` at any time, although copies cached by search engines may persist.
- [Portrait size can slow the first paint] → Compress it and set explicit width and height attributes.
- [Canvas animations can drain battery or stutter on low-end phones] → Reduce the star and particle counts on small screens, pause when the tab is hidden, and skip them entirely when reduced motion is preferred.
- [The loading screen delays first view] → Cap it at 1 second, skip it for reduced motion, and keep the content in the DOM underneath.
- [Motion can cause discomfort] → Honour `prefers-reduced-motion` everywhere. Effects are small (24px rise, 4px lift).
- [The dark palette could fail contrast for small text] → Body text `#8892B0` on black is about 6.5:1 and mint `#64FFDA` is about 15:1. Re-run the Lighthouse accessibility audit after the restyle.
- [Two more dependencies (`motion`, `typewriter-effect`) increase bundle size] → Import only the `motion/react` components used. Bundle size is checked during the build.

## Migration Plan

1. Create a GitHub repository and push the project.
2. Import the repository into Vercel, keeping the Vite preset and default build settings.
3. Check the production URL. Optionally add a custom domain later.

Rollback: use Vercel's "Promote to Production" to restore an earlier deployment.

## Open Questions

- Whether to add a custom domain later or keep the `*.vercel.app` URL.

## Approved Content

This is the content for `src/data/profile.ts`. Use it word for word.

**Identity**
- Name: Purushottam Vyankatrao Barde
- Designation: Senior Data Scientist
- Location: Pune, India
- Hometown: Nanded, Maharashtra
- Date of birth: 17 October 1997 (written with the month name so it can't be misread as MM/DD)
- Contact: Vishnu Barde, +91 94209 11612 (link: `tel:+919420911612`; published with his consent)
- Quote: "Learn steadily, work calmly, and let curiosity lead the way."
- LinkedIn: https://www.linkedin.com/in/purushottam-barde-9687b51aa
- YouTube: https://www.youtube.com/@Purushottam_Barde
- Portrait: source `C:\Users\P.Barde\Downloads\shared image.png`. Alt text: "Portrait of Purushottam Vyankatrao Barde"

**Bio**
> I am a data scientist based in Pune, India, with over seven years of experience in Generative AI, machine learning, and natural language processing. I enjoy building enterprise-grade AI solutions, using Retrieval-Augmented Generation, Google ADK, and cloud-based architectures, that make data and knowledge easier to access. I value continuous learning and clear communication, and I enjoy working closely with engineers, domain experts, and business teams to solve problems thoughtfully.

**Projects**
1. **Charlie Chatbot (Generative AI)**: an intelligent finance-domain chatbot that answers questions over CSV data using retrieval-augmented generation.
   - Built the chatbot with the Gemini 2.0 Flash LLM and a vector database
   - Created a Google BigQuery pipeline for processing and managing financial datasets
   - Designed the LangChain workflow and refined the prompts to improve accuracy
   - Designed a hybrid search (semantic + keyword) for faster, more precise answers
   - Deployed on GCP Cloud Run with Cloud Build, using Docker and GitHub CI/CD
   - Technologies: Python, SQL, LangChain, Gemini 2.0 Flash, BigQuery, Vertex AI, Cloud Run, Cloud Build, Docker
2. **RiskWarden (Machine Learning)**: predictive modelling to help prevent mining accidents.
   - Gathered data from several sources across multiple stages
   - Performed EDA, preprocessing, and feature engineering in Python
   - Developed a model that reached 92% accuracy and refined it as new data arrived
   - Worked closely with data engineers, domain experts, and business analysts
   - Technologies: Python
3. **InsureTrust (Data Analysis)**: identifying fraud in the healthcare sector.
   - Cleaned and analysed data to improve its quality
   - Drew insights through data visualisation and analysis
   - Presented findings and recommendations to stakeholders

**Technical Skills** (skill → icon)
- Generative AI: LLMs (sparkles), RAG (file-search), LangChain (logo), Prompt Engineering (message-square), Fine-tuning (sliders), LoRA (layers), QLoRA (layers), Embeddings (grid of dots), Hybrid Search (search), Vector Databases (database), RAGAS (gauge), FastAPI (logo), Guardrails & Responsible AI (shield-check)
- Agentic AI: AI Agents (bot), ReAct Agents (refresh loop), Google Agent Development Kit (ADK) (Google logo), Tool & Function Calling (wrench), MCP (logo, otherwise plug)
- Cloud & Deployment: GCP (Vertex AI, BigQuery, Cloud Run, Cloud Build) (Google Cloud logo), AWS (S3, EC2) (AWS logo, otherwise cloud), Docker (logo), GitHub (logo)
- Programming Languages: Python (logo), SQL (database)

**Education**
- Master of Business Administration (MBA) – 2024
- Bachelor of Engineering, Mechanical Engineering – 2019

**Interests**
- Professional: Generative AI and agentic AI, natural language processing, applied machine learning, data storytelling
- Personal: Reading books, listening to podcasts, cycling, running

**Gallery** (sources in `Gallary/`)
- `Media.jpg`: "Purushottam standing outdoors with snow-capped mountains behind him"
- `shared image (1).jpg`: "Purushottam in a white formal shirt, standing among green trees"
- `shared image (2).jpg`: "Purushottam smiling in a light blue formal shirt"

**Never include:** street address, house number, locality, landmark, postal code, any phone number other than the contact above, email, or any employer name.
