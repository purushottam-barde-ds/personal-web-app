## 1. Project Skill Chips

- [x] 1.1 Combine each project's technology and skill labels into one chip list, preserving technology-first order and the existing Python chip font/color; verify RiskWarden shows Python followed by all four skill labels without a separate Skills & methods heading.

## 2. Footer Order

- [x] 2.1 Place the copyright/profile-name line before the city-and-country line in the footer; verify “Pune, India” appears directly below the name at desktop and mobile widths.

## 3. Map View

- [x] 3.1 Change the Map action to open a local profile map-view route in a new tab with `noopener noreferrer`; verify the new tab targets the local route rather than the Google Maps embed URL.
- [x] 3.2 Render the configured Google Maps URL inside a titled iframe in the map view; verify the iframe loads and fills desktop, 375px, and 320px viewports without horizontal overflow or visible coordinates.

## 4. Integration Verification

- [x] 4.1 Run `npm run build` and inspect the production preview to verify unified chip styling, footer order, Map new-tab behavior, iframe rendering, and existing Contact Me actions.

## 5. Email Contact Action

- [x] 5.1 Add the approved contact email as optional profile data and validate its format; verify the profile build accepts the supplied address and rejects malformed values.
- [x] 5.2 Add an icon-only Gmail-branded Email action using a `mailto:` target, include it in Contact Me visibility/navigation, and preserve its accessible name without visible email text; verify the link target, icon count, and page text in the production preview.
