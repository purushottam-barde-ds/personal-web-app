## Context

See the proposal for motivation. `Hero` renders a conditional projects action and a conditional LinkedIn action; `App` supplies the projects flag. Other page navigation and contact actions are independent.

## Goals / Non-Goals

**Goals:**

- Remove the hero-only controls and their unused inputs without disturbing other destinations.
- Preserve the existing responsive hero presentation and identity content.

**Non-Goals:**

- Redesign the hero or remove Projects navigation, profile data, or contact actions.

## Decisions

- Remove the action container and both conditional controls, along with the unused `hasProjects` prop and hero-only social destructuring. Keeping an empty container or unused prop would leave unnecessary layout and coupling.
- Keep the existing hero layout and spacing unless a focused viewport check shows an issue. Replacing the buttons with other controls or redesigning the section is outside the requested change.

## Risks / Trade-offs

- [Removing the button also removes a direct hero shortcut] -> Verify Projects remains reachable from navigation and LinkedIn remains available through configured contact actions.
- [The shorter hero content changes alignment] -> Check desktop and mobile layouts for readable content and no unwanted empty action area.

## Migration Plan

No data migration is needed. Deploy normally; roll back the application change if necessary.