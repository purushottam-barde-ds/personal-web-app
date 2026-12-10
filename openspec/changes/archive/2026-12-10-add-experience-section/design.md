## Context

See `proposal.md` for motivation and the delta specs for the behavior contract. The profile is currently stored in `src/data/profile.ts`, typed in `src/data/types.ts`, and rendered by section components. Section navigation and numbering are derived from the sections configured in `src/App.tsx`. The existing profile-content spec excludes employer names, so this change explicitly permits only the three supplied employers within their Experience entries.

## Goals / Non-Goals

**Goals:**
- Keep experience data, local employer-logo references, and the optional Maps destination in the existing single editable profile source.
- Present the career history as a responsive, reverse-chronological timeline between About and Projects.
- Preserve the precision of the supplied dates and keep visible experience locations city-level.
- Add an accessible Map action to Contact Me that opens the approved Google Maps destination.

**Non-Goals:**
- Add responsibilities, metrics, achievements, or role descriptions not supplied by the user.
- Add employer names to project descriptions or other profile sections.
- Add a new dependency or a separate employment-history page.
- Display exact coordinates as visible page text or embed an interactive map in the Contact Me section.

## Decisions

- **Use a typed optional experience list in the profile model.** Each entry carries a title and date label, with optional employer, location, and description fields. This follows the existing data-driven section pattern and avoids hard-coding the supplied biography into JSX. Keep entries in reverse chronological order in the profile source; preserve date labels as provided rather than deriving months or durations.
  - **Alternative considered:** Store the whole timeline as a single formatted text block. Rejected because individual entries would be harder to edit, validate, and render consistently.
- **Render a vertical timeline using the existing section and visual conventions.** Place it after About and before Projects, with role title, employer, date range, location, and description clearly distinguishable. Use a single-column layout on narrow screens and avoid horizontal connectors or fixed-width columns that could cause overflow.
  - **Alternative considered:** Add a separate page or use a dense table. Rejected because this is a compact addition to the existing single-page profile and tables are less suitable for narrow screens.
- **Keep navigation driven by section availability.** Include Experience in the section candidates only when the experience list has entries, so numbering stays consistent and an empty section is never shown.
- **Normalize experience locations to the existing city-level convention.** Display supplied Pune locations as “Pune, India”; do not add district-level or more precise location details.
- **Treat supplied employer names as a specific publication exception.** Show Wolters Kluwer, VOIS, and Cybage Software only on their corresponding experience entries. Keep the existing restriction on naming employers or clients in project content.
- **Bundle employer logo assets locally.** Reference an official logo asset for each employment entry and pair it with the visible employer name; do not hotlink images from employer sites. The career-break entry has no logo.
- **Use the supplied Maps embed URL as an outbound link, not an iframe.** Store it as an optional Google Maps destination and make the fourth Contact Me control open it in a new tab with opener access disabled. The exact approved coordinates may occur only inside this URL; visible locations remain city-level.
- **Keep project technologies and skills distinct.** Preserve Python in RiskWarden's technologies and render Machine Learning, Predictive Modeling, Risk Modeling, and SME Collaboration in a separate Skills & methods group. Do not infer particular algorithms or libraries from the current project description.

## Risks / Trade-offs

- **[Risk] Employer names become public profile content.** The supplied names are explicitly requested for this section; keep the exception limited to these experience entries and do not disclose confidential project details.
- **[Risk] Missing months could invite misleading date precision.** Preserve year-only values for VOIS and Cybage and avoid calculating durations.
- **[Risk] The Maps URL contains precise coordinates.** The user explicitly approved this pin; keep it confined to the configured Maps URL and never render its coordinates as visible text.
- **[Risk] Employer logos could be missing or inconsistent.** Use official local assets, preserve aspect ratios, and retain the visible employer name as the text equivalent.
- **[Trade-off] Timeline visuals may require careful spacing on mobile.** Keep entries in normal document flow and validate at the existing minimum supported viewport width.

## Migration Plan

No data migration or new dependency is required. Add the optional experience entries to the profile source and deploy through the existing static-site build. To roll back, remove the configured experience list; the section and its navigation item should then be omitted.
