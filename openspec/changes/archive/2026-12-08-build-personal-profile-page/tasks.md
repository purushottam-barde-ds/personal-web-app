## 1. Project Setup

- [x] 1.1 Create `.gitignore` excluding `Gallary/`, `Linkedin screen shots/`, `node_modules/`, and `dist/`, then verify `git status` does not list the source folders
- [x] 1.2 Scaffold a React + TypeScript project with Vite at the repository root and verify `npm run dev` serves the starter page
- [x] 1.3 Install and configure Tailwind CSS with contrast-safe colour tokens and the font families, then verify a Tailwind utility class renders in the browser
- [x] 1.4 Add the Google Fonts links (Inter plus the chosen serif display font, with `display=swap`) and the static `<title>`, meta description, and Open Graph tags to `index.html`, then verify they appear in the built `dist/index.html`

## 2. Profile Content

- [x] 2.1 Define the `Profile` TypeScript interface with the required fields (name, designation, city, country, bio) and the optional fields (quote, portrait, LinkedIn, YouTube, hometown, date of birth, contact phone, projects, skills with icon keys, education, professional interests, personal interests, gallery), then verify `tsc` reports an error when a required field is removed
- [x] 2.2 Create `src/data/profile.ts` from the design's "Approved Content" word for word, and verify it contains no street address, postal code, email, employer name, or phone number other than the approved contact
- [x] 2.3 Implement build-time validation for non-empty required fields and for social URLs (`https` and the expected domain), then verify `npm run build` fails for an `http` or wrong-domain LinkedIn URL and for an empty name
- [x] 2.4 Add a `sharp` script that converts the portrait (about 800px wide) and the 3 gallery photos (about 1000px wide) to WebP in `public/images/`, then verify each output is 200 KB or less and has no EXIF metadata

## 3. Page Sections

- [x] 3.1 Build the shared `SocialLinks` component with inline SVG icons, `target="_blank"`, `rel="noopener noreferrer"`, and an `aria-label`. Verify a missing URL renders no link
- [x] 3.2 Build the `Hero` section (portrait with alt text, `<h1>` name, designation, "City, Country", quote, social links). Verify the quote block is omitted when there is no quote and no organisation is shown
- [x] 3.3 Build the `About` section with the bio and personal details (hometown, date of birth, contact phone as a `tel:` link). Verify the text matches the spec scenario and tapping the number on a phone opens the dialler
- [x] 3.4 Build the `Projects` section (name, description, contributions, optional technologies, optional link) and verify a project without technologies or a link renders no empty row or anchor
- [x] 3.5 Build the `SkillChip` component with brand logos (Simple Icons or Devicon) and Lucide fallbacks marked `aria-hidden`, then build the `Skills` section. Verify every chip shows an icon and a label and the screen reader announces only the label
- [x] 3.6 Build the `Education` section and verify each entry shows only the qualification and year, with no institution name
- [x] 3.7 Remove the `Achievements` section and the `achievements` profile field and type, then verify the page has no Achievements & Awards section and `npm run build` passes
- [x] 3.8 Build the `Interests` section with separately labelled "Professional interests" and "Personal interests" groups and verify each group is omitted when its list is empty
- [x] 3.9 Build the `Gallery` section as a responsive grid with lazy-loaded images, alt text, explicit dimensions, and top-anchored cropping. Verify there is no layout shift while images load
- [x] 3.10 Build the `Footer` with social links and location, then compose all sections in `App` in the specified order. Verify the order in the browser and that there is no Experience section
- [x] 3.11 Update the Charlie Chatbot entry in `src/data/profile.ts` to match the design's "Approved Content" (remove FAISS, BM25, and Poetry from the bullets and technologies), then verify none of the three appear in `src/` or the built `dist/`

## 4. Responsiveness and Accessibility

- [x] 4.1 Apply responsive layouts and verify there is no horizontal scrolling at 320px, 375px, 768px, and 1440px widths
- [x] 4.2 Use semantic landmarks (`header`, `main`, `section` with headings, `footer`) and visible focus styles, then verify keyboard tabbing reaches every link in order with a visible focus indicator
- [x] 4.3 Run a Lighthouse accessibility audit and verify there are no colour-contrast or missing-alt-text failures (score ≥ 95)

## 6. Visual Style (Reference Portfolio)

- [x] 6.1 Install `motion` and `typewriter-effect` and verify `npm run build` passes
- [x] 6.2 Replace the theme tokens with the dark palette (black, `#0a0a0a`, `#8892B0`, `#CCD6F6`, `#64FFDA`) and fonts (Inter body, system monospace for navigation, headings, and labels). Remove Playfair Display from `index.html` and verify `dist/index.html` no longer requests it
- [x] 6.3 Build the "PB" monogram loading screen and verify it disappears within 1 second, is not shown with reduced motion, and the page content is in the DOM while it is visible
- [x] 6.4 Build the fixed top navigation with numbered links to the rendered sections and the mobile slide-in menu. Verify the links scroll to sections without headings hidden under the bar, the menu button exposes `aria-expanded`, Escape closes the menu and returns focus, focus stays inside the open menu, and omitted sections have no link
- [x] 6.5 Build the fixed social side rail for viewports 768px and wider and remove the social links from the hero. Verify the rail stays visible while scrolling and is hidden below 768px
- [x] 6.6 Restyle the hero ("Hi, I am", name, "I'm a" plus the designation typed once, quote, "View Projects" and "Connect on LinkedIn" buttons, portrait glow ring). Verify both buttons work as specified, the screen reader announces "Senior Data Scientist" once as a whole phrase, and the plain text shows with reduced motion
- [x] 6.7 Apply numbered monospace section headings, mint-bordered cards, and skill tiles in bordered panels, drawing dark brand logos (GitHub, LangChain, MCP, Google) in light slate. Verify every logo is visible on the black background
- [x] 6.8 Add the scroll reveal (fade and rise, once) and hover lift with `motion`. Verify reduced motion disables both and all content is visible if animation does not run
- [x] 6.9 Build the starfield and hero particle canvases (`aria-hidden`, `pointer-events: none`, scaled for device pixel ratio, with fewer elements on small screens). Verify links over them can be clicked, the animation pauses when the tab is hidden, and nothing is mounted with reduced motion
- [x] 6.10 Re-verify the restyled page: no horizontal scrolling at 320px, 375px, 768px, and 1440px; keyboard focus visible in order; Lighthouse accessibility score of 95 or more with no contrast or alt-text failures; and cumulative layout shift of 0.1 or less

## 5. Deployment

- [ ] 5.1 Create the GitHub repository, push the code, and verify the repository contains no build output, LinkedIn screenshots, or original photos
- [ ] 5.2 Import the repository into Vercel with the Vite preset and verify the production `*.vercel.app` URL serves the page
- [ ] 5.3 Open a test pull request and verify Vercel posts a preview deployment URL
- [ ] 5.4 Inspect the deployed page source and verify it contains no street address, postal code, email, employer name, or phone number other than the approved contact
