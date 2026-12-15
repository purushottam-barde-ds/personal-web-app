## Why

Visitors can currently reach only LinkedIn and YouTube from the fixed left rail, even though Contact Me offers additional contact actions. Mirroring the contact actions gives visitors consistent access as they scroll.
Browser link previews also expose contact destinations on hover; these should not be displayed for contact actions.

## What Changes

- Show all configured Contact Me actions in the left rail in the same order: Call, LinkedIn, YouTube, Map, Email.
- Keep each action's destination, activation behavior, accessible name, and availability aligned with Contact Me.
- Avoid displaying destination previews when hovering over actions in either location. This is a presentation change, not a guarantee that destinations are secret.
- Preserve the rail's fixed desktop layout and existing mobile visibility behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `profile-page`: The desktop side rail mirrors the configured Contact Me actions and their order instead of showing social links alone.

## Impact

- Affects the profile page's side rail and shared contact-action rendering; native link-specific interactions may change.
- No changes to profile content, action destinations, dependencies, or the mobile navigation are intended.