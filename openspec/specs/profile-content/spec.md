# profile-content Specification

## Purpose

Defines the single source of profile content shown on the personal page: its fields, which are required, and the privacy rules that limit which personal information may be published.

## Requirements

### Requirement: Single editable content source
All personal and professional content on the page SHALL come from one profile content source. Updating that source SHALL change the rendered page without any change to layout or presentation code.

#### Scenario: Update designation
- **WHEN** the designation is changed in the profile content and the site is rebuilt
- **THEN** the page shows the new designation everywhere it appears

### Requirement: Required and optional fields
The profile content SHALL require name, designation, city, country, and bio. The following fields SHALL be optional: quote, portrait, LinkedIn URL, YouTube URL, hometown, date of birth, contact phone (number and contact name), projects, technical skills, education, professional interests, personal interests, and gallery photos.

#### Scenario: Missing required field
- **WHEN** a required field is missing or empty
- **THEN** the build fails with a message naming the missing field

#### Scenario: Optional field absent
- **WHEN** an optional field is absent
- **THEN** the build succeeds and the related element or section is omitted

### Requirement: Location limited to city level
The profile content SHALL represent the current location as a city and country, and the hometown as a city and state. The page SHALL NOT display a street address, house number, locality, landmark, postal code, or geographic coordinates.

#### Scenario: Location shown
- **WHEN** the page renders location details
- **THEN** it shows only "Pune, India" and "Nanded, Maharashtra"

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

### Requirement: Employers not named
The profile content and the published page SHALL NOT name any current or past employer or client organisation.

#### Scenario: Employer names absent
- **WHEN** the built site is inspected
- **THEN** no current or past employer or client organisation is named

### Requirement: Published photos carry no location metadata
Every published image (portrait and gallery) SHALL be free of embedded metadata such as GPS coordinates, camera details, and capture timestamps.

#### Scenario: Image metadata check
- **WHEN** a published image is inspected for metadata
- **THEN** it contains no GPS coordinates or other EXIF data

### Requirement: Source material is not published
The raw source files (original photos, LinkedIn screenshots, and the resume) SHALL NOT be committed to the repository or included in the deployed site.

#### Scenario: Repository review
- **WHEN** the repository and the deployed site are inspected
- **THEN** they contain no LinkedIn screenshots, original full-size photos, or resume files

### Requirement: Published selections are curated
The profile content source SHALL publish exactly two projects: Charlie Chatbot and RiskWarden. It SHALL publish exactly two professional interests: Generative AI and agentic AI, and Data storytelling. The source SHALL NOT include InsureTrust, Natural language processing, or Applied machine learning in their respective published lists.

#### Scenario: Project selection rendered
- **WHEN** the page is built from the profile content
- **THEN** Projects renders Charlie Chatbot and RiskWarden and does not render InsureTrust

#### Scenario: Professional interest selection rendered
- **WHEN** the page is built from the profile content
- **THEN** Professional interests renders only "Generative AI and agentic AI" and "Data storytelling"

#### Scenario: Curated lists remain editable
- **WHEN** an authorised maintainer updates either retained project or professional interest in the single profile content source
- **THEN** the built page reflects the update without separate presentation-code changes

### Requirement: Social URLs are validated
Each provided social URL SHALL be an absolute `https` URL on the expected domain: `linkedin.com` for LinkedIn and `youtube.com` or `youtu.be` for YouTube.

#### Scenario: Invalid social URL
- **WHEN** the LinkedIn URL uses `http` or points to a different domain
- **THEN** the build fails with a message identifying the invalid URL
