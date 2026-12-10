## MODIFIED Requirements

### Requirement: Required and optional fields
The profile content SHALL require name, designation, city, country, and bio. The following fields SHALL be optional: quote, portrait, LinkedIn URL, YouTube URL, Google Maps URL, contact email, hometown, date of birth, contact phone (number and contact name), experience, projects, technical skills, education, professional interests, personal interests, and gallery photos. A provided contact email SHALL be a valid email address.

#### Scenario: Missing required field
- **WHEN** a required field is missing or empty
- **THEN** the build fails with a message naming the missing field

#### Scenario: Optional field absent
- **WHEN** an optional field is absent
- **THEN** the build succeeds and the related element or section is omitted

#### Scenario: Invalid contact email
- **WHEN** a configured contact email is not a valid email address
- **THEN** the profile build fails with an error identifying the invalid contact email

### Requirement: Sensitive personal data excluded
The profile content and the published page SHALL NOT include a street address, postal code, any phone number other than the single approved contact number, any email address other than the approved contact email `purushottambarde84@gmail.com` in the configured `mailto:` target, identity document numbers, or confidential employer or project information. The approved contact email SHALL NOT appear as visible text and SHALL be published only with the user's consent. The approved contact SHALL be Purushottam Barde with display number +91 95520 68704 and dial target +919552068704, published only with consent.

#### Scenario: Published output review
- **WHEN** the built site is inspected
- **THEN** it contains no street address, postal code, identity document number, or phone number other than +91 95520 68704; the approved email appears only in the Email action's `mailto:` target and not as visible text

#### Scenario: Approved contact source values
- **WHEN** the single profile content source is inspected
- **THEN** it contains the contact name Purushottam Barde, display number +91 95520 68704, telephone value +919552068704, and approved contact email purushottambarde84@gmail.com

#### Scenario: Contact values rendered
- **WHEN** the page renders the Contact Me section
- **THEN** it does not show the contact name, display number, or contact email as visible text; its Call icon targets tel:+919552068704 and its Email icon targets mailto:purushottambarde84@gmail.com
