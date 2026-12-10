## Context

See `proposal.md` for motivation and the profile-page delta spec for the behavior contract. The Contact Me controls already share the same dimensions, foreground/hover classes, and interaction states. The Gmail mark currently uses its brand hex value, while the other icons inherit the control's text color.

## Goals / Non-Goals

**Goals:**
- Make every Contact Me icon use the shared foreground and hover colors from the contact control.
- Preserve the Gmail brand shape, accessible action name, button dimensions, and link behavior.

**Non-Goals:**
- Change icon order, destinations, sizes, or control layout.
- Recolor brand marks outside the Contact Me action group.
- Add dependencies or replace the Gmail mark with a generic envelope.

## Decisions

- **Render the Gmail SVG with `currentColor`.** The contact control already supplies the shared foreground color and mint hover color. Inheriting `currentColor` keeps the recognizable Gmail mark while removing the red fill that conflicts with the site's palette.
  - **Alternative considered:** Replace the Gmail mark with a generic outline icon. Rejected because the user requested the Gmail icon and only its color is inconsistent.
  - **Alternative considered:** Add a Gmail-specific neutral color. Rejected because it would still differ from the other contact icons.

## Risks / Trade-offs

- **[Trade-off] The Gmail mark loses its familiar multicolor treatment.** This is intentional to preserve a consistent contact-control palette; its shape and accessible label remain unchanged.
- **[Risk] SVG fill may not inherit the hover color.** Verify computed icon color in default and hover states in the production preview.

## Migration Plan

No data migration or new dependency is required. Deploy through the existing static-site build. Reverting the Gmail icon fill restores the previous brand-red appearance.
