## Context

See `proposal.md` for motivation and the profile-page delta spec for observable behavior. The profile uses a single-page React app. Project technologies and skills are stored separately and currently render as separate chip groups; the footer shows location before the copyright/name line; and the Map action opens the configured Google Maps embed URL directly.

## Goals / Non-Goals

**Goals:**
- Keep project technologies and skills as separate data fields while presenting their labels in one visual chip group.
- Place the current location beneath the copyright/name line in the footer.
- Open a new tab on the profile site that embeds the configured Google Maps URL in an iframe.
- Add an icon-only mailto action for the user-approved contact email, with no visible address text.

**Non-Goals:**
- Change the skill labels or the approved map destination.
- Embed a map inline in Contact Me or open the Google URL directly as a document.
- Add a new routing dependency or expose the map coordinates as visible page text.

## Decisions

- **Combine project labels at render time.** Render the technologies array followed by the skills array in one list, using the existing technology chip styling for every label. Keep the two data fields separate for semantics and future editing, but omit the Skills & methods heading.
  - **Alternative considered:** Merge skills into technologies in profile data. Rejected because Python is a software technology while the other labels describe skill areas.
- **Order footer lines as name then location.** Keep the existing centered footer layout and place the current city/country line immediately below the copyright/name line.
- **Use a local map-view query route in the new tab.** The Map action opens the profile site with a map-view query flag and `target=_blank` plus `noopener noreferrer`. The app renders a focused map view whose iframe source is the configured Google Maps embed URL. This preserves the requested new-tab behavior while ensuring the Google embed URL is consumed by an iframe.
  - **Alternative considered:** Open the Google embed URL directly. Rejected because Google displays an instruction that the URL must be used inside an iframe.
  - **Alternative considered:** Reveal an iframe inline or in a modal. Rejected because the user requested a new tab.
- **Keep the approved email in profile content and link through `mailto:`.** Render only a Mail icon with an accessible action name; do not print the address in the page. A `mailto:` target is still public in the built markup, which is an intentional exception to the existing email privacy restriction.

## Risks / Trade-offs

- **[Risk] Google may block or fail to load the embedded map.** Keep the iframe sized to the viewport, give it a descriptive title, and verify the configured source in the production preview.
- **[Risk] The mailto address can be harvested from published markup.** Include only the user-approved address, keep it out of visible text, and validate its format during the build.
- **[Trade-off] The map view is a focused second view of the same single-page app.** Use a query flag rather than a routing dependency or a separate content source.

## Migration Plan

No data migration or new dependency is required. Deploy through the existing static-site build. Reverting the change restores the prior chip grouping, footer order, and direct Map action behavior.
