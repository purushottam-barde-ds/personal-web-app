## Why

The Contact Me section currently treats the phone as underlined text and the social links as different pill-style controls, so the three contact methods do not feel equally prominent or visually consistent. The Technical Skills section is also presented as large stacked cards, which is harder to scan than the compact, icon-led left/right organization used by the referenced portfolio.

## What Changes

- Replace the approved contact identity with `Purushottam Barde` and the number `+91 95520 68704` (`tel:+919552068704`).
- Make the displayed phone number and a call icon activate the device dialler.
- Present Call, LinkedIn, and YouTube as a left-aligned group of equal-sized, consistent icon controls with accessible names and visible focus states.
- Keep LinkedIn and YouTube opening in a new tab with safe link isolation while the call action uses the telephone protocol.
- Reorganize Technical Skills into a balanced two-column category layout on larger screens while retaining a single-column layout on mobile.
- Show skills as compact, icon-led items with consistent icon and text alignment, inspired by the referenced portfolio without copying its implementation or branding.
- Preserve the existing skill categories, skill names, page colors, motion preferences, and responsive behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `profile-page`: Update Contact Me action presentation and the visual organization of Technical Skills.
- `profile-content`: Update the approved contact phone identity, display number, and dial target.

## Impact

- The contact source values in `src/data/profile.ts` will change.
- `src/components/Contact.tsx` will own the consistent call/social icon treatment, potentially reusing or extending the existing icon components.
- `src/components/Skills.tsx` will change its category grid and skill-item layout without changing profile skill data.
- The Contact Me and Technical Skills changes will be verified for mobile, desktop, keyboard focus, hover/focus consistency, and safe external-link behavior.
