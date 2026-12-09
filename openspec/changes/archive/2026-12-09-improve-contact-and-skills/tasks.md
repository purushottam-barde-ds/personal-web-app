## 1. Update Contact Content

- [x] 1.1 Update `src/data/profile.ts` to use Purushottam Barde, display number +91 95520 68704, and telephone value +919552068704, and verify the old contact values no longer remain in the profile source

## 2. Refine Contact Me

- [x] 2.1 Extend `src/components/SocialLinks.tsx` with a Contact Me icon-button variant that preserves configured-link filtering, accessible labels, new-tab behavior, and `noopener noreferrer`, and verify existing pill and side-rail variants remain unchanged
- [x] 2.2 Update `src/components/Contact.tsx` to render the displayed number and a Lucide call action as `tel:+919552068704` links, and verify both call targets use the configured telephone value
- [x] 2.3 Present Call, LinkedIn, and YouTube as one left-aligned action group with equal control and icon dimensions, consistent hover/focus states, and no layout shift, and verify all controls are at least 44px in each dimension
- [x] 2.4 Verify Contact Me omits unavailable actions without empty controls or text and keeps the fixed side rail, Hero LinkedIn CTA, and footer behavior intact

## 3. Reorganize Skills

- [x] 3.1 Update `src/components/Skills.tsx` so category groups use a two-column grid at `md` widths and above and a single column below `md`, and verify the existing four category groups retain source order
- [x] 3.2 Convert skill tiles into compact icon-led items with consistent icon dimensions and label alignment while preserving skill names, icons, reduced-motion behavior, and hover/focus semantics, and verify no category or skill is lost

## 4. Verify Behavior And Presentation

- [x] 4.1 Run `npm run build` and verify TypeScript, profile validation, and the Vite production build pass
- [x] 4.2 Inspect the rendered page at 320px, 375px, tablet, and desktop widths and verify the left-aligned contact actions, two-column desktop skills, single-column mobile skills, and no horizontal overflow
- [x] 4.3 Verify keyboard and accessibility behavior: both call links target the configured number, Call/LinkedIn/YouTube have identifying names and visible focus, social links open safely in a new tab, and skill text remains the only announced label
