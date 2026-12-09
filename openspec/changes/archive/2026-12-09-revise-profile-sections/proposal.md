## Why

The profile page currently exposes personal details that the owner no longer wants in About and places social/contact actions away from the main section flow. The project list and professional interests also need to be shorter and more focused.

## What Changes

- Remove the InsureTrust project, leaving Charlie Chatbot and RiskWarden.
- Remove "Natural language processing" and "Applied machine learning" from Professional interests, leaving "Generative AI and agentic AI" and "Data storytelling".
- Remove the hometown and date-of-birth tiles from the About section.
- Remove the approved contact phone from About and present it in a new seventh content section named "Contact Me".
- Move the inline LinkedIn and YouTube links from the footer into the Contact Me section.
- Add Contact Me to the section order and numbered navigation while preserving the fixed side rail and the Hero LinkedIn call-to-action.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `profile-page`: Revise section order and ownership of personal details, contact information, and social links.
- `profile-content`: Revise the published project set, professional interests, and optional display fields used by the page.

## Impact

- Profile content in `src/data/profile.ts` will contain only the two retained projects and two retained professional interests.
- Profile types and validation may need to continue supporting optional hometown/date-of-birth/contact/social fields without requiring their display in About.
- The React section composition, navigation candidates, About presentation, social-link placement, and related styles will change.
- Existing responsive, accessibility, reduced-motion, and privacy requirements remain in force.
