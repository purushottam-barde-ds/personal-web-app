## MODIFIED Requirements

### Requirement: Sensitive personal data excluded
The profile content and the published page SHALL NOT include a street address, postal code, any phone number other than the single approved contact number, an email address, identity document numbers, or confidential employer or project information. The approved contact SHALL be Purushottam Barde with display number +91 95520 68704 and dial target +919552068704, published only with consent.

#### Scenario: Published output review
- **WHEN** the built site is inspected
- **THEN** it contains no street address, postal code, email address, identity document number, or phone number other than +91 95520 68704

#### Scenario: Approved contact source values
- **WHEN** the single profile content source is inspected
- **THEN** it contains the contact name Purushottam Barde, display value +91 95520 68704, and telephone value +919552068704

#### Scenario: Contact values rendered
- **WHEN** the page renders the Contact Me section
- **THEN** it does not show the contact name or display number as visible text, and its Call icon targets tel:+919552068704
