## Why

The Gmail brand icon is red while the other Contact Me icons follow the site's slate foreground and mint hover treatment. Using a shared theme-driven color for every contact icon will make the action group visually consistent without changing its layout or destinations.

## What Changes

- Render the Gmail icon using the same theme-driven foreground color as the other Contact Me icons, including the shared mint hover state.
- Define a consistent icon-color requirement for Call, Email, LinkedIn, YouTube, and Map controls.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `profile-page`: Require Contact Me icons to use consistent theme colors and interaction states rather than brand-specific hues.

## Impact

- Gmail icon rendering in `src/components/icons.tsx`.
- Contact icon color behavior in `src/components/Contact.tsx` and `src/components/SocialLinks.tsx`.
- Delta specification for `profile-page`.
- No new dependencies or destination changes are required.
