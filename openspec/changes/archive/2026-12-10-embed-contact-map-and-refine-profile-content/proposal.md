## Why

The RiskWarden project currently separates its machine-learning skills from Python and styles the two groups differently, while the footer places the location above the profile name. The Contact Me Map action opens Google's embed URL directly, which displays an instruction to use the URL in an iframe instead of showing the map.

## What Changes

- Render RiskWarden's Python and machine-learning skill labels together as one chip group, using the existing Python chip typography and color, without a separate Skills & methods heading.
- Place the current city and country below the copyright/name line in the footer.
- Make the Contact Me Map action open a new tab on the profile site that embeds the configured Google Maps URL in an iframe instead of navigating directly to that URL.
- Add an icon-only Gmail action in Contact Me that opens a mailto link to the approved address without displaying the address as page text.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `profile-page`: Change project skill-chip presentation, footer location order, and Contact Me behavior for Map and Email actions.
- `profile-content`: Permit the approved contact email as a mailto target and validate its format while continuing to exclude it from visible text.

## Impact

- Project card rendering in `src/components/Projects.tsx`.
- Footer, map-view routing, and Contact Me actions in `src/App.tsx` and `src/components/Contact.tsx`.
- Profile data types and validation for the approved contact email in `src/data/`.
- Delta specifications for `profile-page` and `profile-content`.
- No new third-party dependencies are anticipated; the map view uses the already configured Google Maps embed URL.
