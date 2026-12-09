## Why

There is no public page that presents my professional identity: my designation, my skills, and the projects I have worked on. A profile-led personal webpage gives recruiters, colleagues, and other visitors one credible place to learn who I am and how to reach me. It keeps private details such as my street address, other contact numbers, and employers off the page.

## What Changes

- Build a new single-page, profile-led personal website from scratch. The workspace has no application code yet.
- Hero section with portrait, the greeting "Hi, I am", name, typed designation, city and country, a personal quote, and "View Projects" and "Connect on LinkedIn" buttons. LinkedIn and YouTube links sit in a fixed side rail on wide screens and in the footer.
- About section with a short bio.
- Projects section with each project's name, description, my contributions, and the technologies used.
- Technical skills, grouped by category, each shown as a chip with an icon and a label.
- Education section showing each qualification and its passing year only.
- Professional interests and personal interests, labelled separately.
- Gallery section with personal photos.
- Footer with social links and location.
- All page content comes from one editable profile data file, so updating details needs no component changes.
- Personal details in the About section: hometown (Nanded, Maharashtra), date of birth, and one contact phone number (Vishnu Barde, published with his consent).
- Privacy rules: location is limited to my current city and country plus my hometown and state. The page never shows a street address, postal code, any phone number other than the approved contact number, an email address, or the name of any current or past employer. Published photos carry no location metadata.
- Responsive, accessible layout. The page is built as a static site and deployed to Vercel from GitHub.
- Dark visual style modelled on the reference portfolio (https://new-portfolio-taupe-five-31.vercel.app/). It includes a black background with a mint accent and monospace headings, a brief "PB" loading screen, a fixed numbered navigation bar with a mobile menu, a fixed social side rail on wide screens, and a typed designation with two call-to-action buttons in the hero. Effects include a twinkling starfield background, mouse-reactive particles behind the hero, sections that reveal on scroll, and tiles that lift on hover. All motion respects the visitor's reduced-motion preference. The style is reimplemented independently; no code, images, or text are copied from the reference site.

## Capabilities

### New Capabilities
- `profile-page`: The sections the personal profile page renders, their order and content, and the responsive, accessible, and social-link behaviour.
- `profile-content`: The single profile data source, its required and optional fields, and the privacy rules that limit which personal information can be published.

### Modified Capabilities

## Impact

- New front-end project in the repository: React, Vite, and Tailwind CSS.
- New dependencies: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, icon sets for skill chips (brand logos and outline icons), `motion` (Framer Motion) for scroll and hover animation, `typewriter-effect` for the typed designation, and an image optimisation tool for development only.
- External services: Vercel hosts the site and deploys from a GitHub repository. Google Fonts supplies the web fonts.
- Local source folders (`Gallary/` and `Linkedin screen shots/`) are inputs only and must never be committed or published.
- No backend, database, API, or authentication.
