## Purpose

Defines the single source of profile content shown on the personal page: its fields, which are required, and the privacy rules that limit which personal information may be published.

## ADDED Requirements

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
The profile content and the published page SHALL NOT include a street address, postal code, any phone number other than the single approved contact number, an email address, identity document numbers, or confidential employer or project information. The approved contact number SHALL be published only with the consent of the person it belongs to.

#### Scenario: Published output review
- **WHEN** the built site is inspected
- **THEN** it contains no street address, postal code, email address, identity document number, or phone number other than the approved contact number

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

### Requirement: Social URLs are validated
Each provided social URL SHALL be an absolute `https` URL on the expected domain: `linkedin.com` for LinkedIn and `youtube.com` or `youtu.be` for YouTube.

#### Scenario: Invalid social URL
- **WHEN** the LinkedIn URL uses `http` or points to a different domain
- **THEN** the build fails with a message identifying the invalid URL
