## Context

See the proposal for motivation. `Contact` builds phone, social, map, and email actions, while `SideRail` receives only social data and uses a separate icon style. `App` has the full profile available to both. The rail is fixed and hidden below 768px; the map action opens the site's existing map view.

## Goals / Non-Goals

**Goals:**

- Keep both locations synchronized as optional profile fields change.
- Preserve action outcomes, accessibility, and presentation appropriate to each location while avoiding destination previews on hover.

**Non-Goals:**

- Change profile data, the map view, the contact section's visual design, or the mobile navigation.
- Add dependencies or introduce a new mobile rail.

## Decisions

- Derive the configured actions in one ordered, reusable place and render them in both locations with location-specific styles. Pass the necessary profile data to the rail from `App`. This avoids duplicating ordering, conditions, URLs, and labels; independently adding the missing links to the rail would be simpler initially but could drift later.
- Render the shared actions as accessible buttons, not anchors with destination URLs, so hovering does not trigger a browser link-status preview. Activate `tel:` and `mailto:` destinations from the user gesture, and open social destinations and the site's `?view=map` in new tabs with `noopener,noreferrer`. Reuse the existing icons and accessible names and support keyboard activation. Normal links were considered but expose their destinations in the browser's hover preview.
- Keep the rail fixed at the existing desktop breakpoint and retain its compact icon styling. Check that the longer stack remains usable at short desktop heights without obscuring content; adapt sizing or scrolling if needed. Enlarging the rail to match the contact buttons would take unnecessary space.

## Risks / Trade-offs

- [Shared rendering changes existing Contact Me actions] -> Verify order, destinations, accessible names, new-tab security, and appearance in both locations.
- [Additional rail icons crowd a short viewport] -> Check representative short desktop viewports and keep all actions visible and reachable.
- [Partial profiles hide the rail incorrectly] -> Verify individual missing actions, non-social-only profiles, and an entirely empty contact profile.
- [Buttons do not offer native link context-menu actions or guarantee destination secrecy] -> Treat hover-preview suppression as presentation only and verify action outcomes and accessible keyboard operation in both locations.
- [New-tab or protocol activation may be blocked or behave differently across browsers] -> Trigger navigation directly from user activation and verify supported desktop and mobile browsers.

## Migration Plan

No data migration is needed. Deploy the application normally; roll back the application change if needed.