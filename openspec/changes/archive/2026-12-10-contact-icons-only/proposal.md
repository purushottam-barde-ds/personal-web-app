## Why

The Contact Me section currently shows "Purushottam Barde, +91 95520 68704" as text above the Call, LinkedIn, and YouTube icons. The name already appears in the hero, and the number does not need to be readable on the page. Showing only the three icons makes the section cleaner while keeping every way to get in touch.

## What Changes

- Remove the visible contact name and phone number text (and its "Phone" label) from the Contact Me section.
- Keep the three icon controls, Call, LinkedIn, and YouTube, in the same order, size, and style.
- Keep the Call icon opening the device dialler for +919552068704, with an accessible name so screen reader users still know what it does.
- No change to the profile content: the contact name and number stay in the data file, because the Call icon still needs them.
- Out of scope: the hometown and date of birth stay in the content file and remain hidden, the side rail and hero are unchanged, and no other spec drift is addressed.

## Capabilities

### New Capabilities

### Modified Capabilities
- `profile-page`: The "Social links and contact information are grouped" requirement no longer shows the contact name and number as text. The Contact Me section shows only the Call, LinkedIn, and YouTube icons, and the Call icon still starts a call.
- `profile-content`: The "Sensitive personal data excluded" requirement's rendering scenario no longer expects the name and number to appear as text in Contact Me. The approved contact values and the dial target are unchanged.

## Impact

- Code: `src/components/Contact.tsx` only.
- No new dependencies, data changes, or deployment changes. The site is redeployed by pushing to GitHub as usual.
