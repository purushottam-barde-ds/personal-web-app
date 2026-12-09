## 1. Curate Profile Content

- [x] 1.1 Remove the InsureTrust entry from `src/data/profile.ts` and verify the Projects data contains exactly Charlie Chatbot and RiskWarden
- [x] 1.2 Remove Natural language processing and Applied machine learning from `src/data/profile.ts` and verify Professional interests contains exactly Generative AI and agentic AI plus Data storytelling

## 2. Revise About And Add Contact

- [x] 2.1 Simplify `src/components/About.tsx` to render the bio only and verify no hometown, date-of-birth, or contact tile code or text remains in About
- [x] 2.2 Add a Contact component using `Section` and `SocialLinks`, with conditional phone/social rendering, and verify its phone link uses the configured `tel:` value and social links retain safe new-tab behavior
- [x] 2.3 Update `src/App.tsx` to add Contact Me after Gallery as the seventh navigable content section and verify its number is derived from the same filtered navigation candidates as the other sections
- [x] 2.4 Remove inline `SocialLinks` from the footer while retaining the wide-screen side rail and Hero LinkedIn action, and verify rendered footer anchors contain no LinkedIn or YouTube links

## 3. Verify Page Behavior

- [x] 3.1 Run `npm run build` and verify TypeScript, profile validation, and the Vite production build all pass
- [x] 3.2 Inspect the app at desktop and 375px mobile widths and verify the section order, bio-only About section, two projects, two professional interests, Contact Me content, responsive layout, and navigation are correct
- [x] 3.3 Verify keyboard and assistive-technology behavior for Contact Me: the numbered link reaches the heading without fixed-bar overlap, the phone link is reachable, and LinkedIn/YouTube links announce their network and open in a new tab safely
