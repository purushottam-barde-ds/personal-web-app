## Context

Contact Me currently renders a text-only `tel:` link on the left and pill-shaped LinkedIn/YouTube links on the right. Technical Skills renders every category as a full-width card with square skill tiles in a multi-column grid. The site already has Lucide icons, dedicated LinkedIn/YouTube artwork, Tailwind utilities, and reduced-motion behavior.

See `proposal.md` for the motivation and the two delta specs for observable requirements. The linked portfolio is used only as visual inspiration for compact, icon-led skill presentation and balanced left/right organization; its branding, exact text, and implementation are out of scope.

## Goals / Non-Goals

**Goals:**
- Give Call, LinkedIn, and YouTube equal visual priority through one consistent action-control treatment.
- Keep the profile source as the only place that stores the contact identity and telephone values.
- Make skill categories and items faster to scan without changing the existing categories or skill names.
- Preserve keyboard access, visible focus, safe external links, responsive stacking, and existing motion preferences.

**Non-Goals:**
- Copy the referenced portfolio's branding, page structure, source code, or exact visual assets.
- Add a contact form, messaging backend, email address, WhatsApp action, or additional social networks.
- Change project, interest, education, gallery, or Hero section content.
- Add new icon or UI dependencies.

## Decisions

### Use one shared contact-action geometry

Contact Me will display the contact name and number on the left, followed by a compact left-aligned action group. The Call, LinkedIn, and YouTube controls will use the same fixed width, height, border, icon size, hover state, focus state, and spacing. The displayed number and Call icon will both point to the profile's `contactPhone.tel` value.

Rationale: Equal geometry removes the current hierarchy between the phone and social methods while keeping the controls recognizable and easy to tap.

Alternative considered: Keep the number as a text link and move only the social pills beside it. Rejected because the call action would still have a different visual form and interaction target.

### Reuse existing social artwork and Lucide for Call

The existing LinkedIn and YouTube icon components will be reused. The Call control will use the `Phone` icon already available from `lucide-react`. The existing `SocialLinks` component may gain a contact-icon variant so Contact Me and the side rail can share URL filtering, safe external-link attributes, and accessible labels while retaining different visual variants.

Rationale: This avoids duplicate URL-safety logic and keeps all three icon controls visually consistent without adding a dependency.

Alternative considered: Draw a custom phone SVG. Rejected because Lucide is already installed and produces the expected outline style.

### Keep Contact Me left-aligned at every breakpoint

The Contact Me content will use a stable left alignment on mobile and desktop rather than pushing social controls to the far right. The number block remains readable, and the action group can wrap beneath it only when space requires it.

Rationale: This directly satisfies the requested left-side organization and preserves a predictable reading order.

Alternative considered: Retain the current space-between layout and only change the icon shapes. Rejected because it would keep the social actions visually separated on the right.

### Convert category stacks and large skill tiles into a compact two-column system

At `md` widths and above, the four skill category groups will form a two-column grid. Each category remains an independent group, while its skills switch from large square tiles to compact horizontal or wrapping icon-and-label items. Below `md`, categories and their contents stack into one column. Icons and labels use fixed alignment and dimensions across all groups.

Rationale: The two-column category layout creates the requested left/right organization, and compact items expose more skills without oversized repeated cards.

Alternative considered: Use CSS columns/Masonry to flow individual groups by height. Rejected because source order and predictable keyboard/document order are clearer with a regular two-column grid.

### Keep all source values unchanged except the approved phone contact

The skill arrays, social URLs, categories, and profile types remain unchanged. Only `contactPhone.name`, `contactPhone.display`, and `contactPhone.tel` change in the profile source.

Rationale: The request is presentation-focused and includes one explicit contact-data correction; changing the skill model would create unnecessary migration risk.

## Risks / Trade-offs

- [Risk] Four contact and social hit areas with equal geometry may crowd small viewports. → Use wrapping, a fixed 44px-or-larger control size, and retain left alignment at 320px wide.
- [Risk] Two-column skill categories with different item counts can have uneven card heights. → Let CSS Grid align rows naturally and prioritize readable item order over forced equal-height content.
- [Risk] Compact icon items could reduce hover-lift clarity. → Retain subtle existing hover treatment on the item container without scaling the icon itself.
- [Risk] A call icon can be less obvious than a text link. → Add an explicit accessible name and keep the readable formatted number as a second `tel:` target.

## Migration Plan

1. Update the approved contact values in the single profile content source.
2. Refactor Contact Me to render the new equal-sized Call, LinkedIn, and YouTube controls and reuse the existing social-link URL handling.
3. Reorganize `Skills` into a responsive two-column category grid with compact icon-led skill items.
4. Build and inspect the page at 320px, 375px, tablet, and desktop widths; verify phone targets, external-link safety, focus styles, and no horizontal overflow.

Rollback consists of restoring the previous profile values and component presentation; no persisted data or external service migration is involved.
