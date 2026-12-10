## MODIFIED Requirements

### Requirement: Required and optional fields
The profile content SHALL require name, designation, city, country, and bio. The following fields SHALL be optional: quote, portrait, LinkedIn URL, YouTube URL, Google Maps URL, hometown, date of birth, contact phone (number and contact name), experience, projects, technical skills, education, professional interests, personal interests, and gallery photos.

#### Scenario: Missing required field
- **WHEN** a required field is missing or empty
- **THEN** the build fails with a message naming the missing field

#### Scenario: Optional field absent
- **WHEN** an optional field is absent
- **THEN** the build succeeds and the related element or section is omitted

### Requirement: Location limited to city level
The profile content SHALL represent the current location as a city and country, and the hometown as a city and state. The page SHALL NOT display a street address, house number, locality, landmark, postal code, or geographic coordinates as visible text. The exact coordinates approved for the Contact Me Google Maps destination MAY appear only inside that configured URL and SHALL NOT appear in visible text or any other published link.

#### Scenario: Location shown
- **WHEN** the page renders location details
- **THEN** visible location details show only "Pune, India" and "Nanded, Maharashtra"

#### Scenario: Approved coordinates confined to Maps URL
- **WHEN** the approved Google Maps destination is configured
- **THEN** its exact coordinates appear only within that Maps URL, and no coordinates appear as visible page text

### Requirement: Employers not named
The profile content and the published page SHALL NOT name any employer or client organisation in project descriptions or other content, except for the following employers explicitly approved for the Experience section: Wolters Kluwer, VOIS, and Cybage Software. The approved employer names SHALL appear only as part of their corresponding experience entries. Confidential employer or client project information SHALL remain excluded.

#### Scenario: Approved experience employers
- **WHEN** the published Experience section is inspected
- **THEN** it may name Wolters Kluwer, VOIS, and Cybage Software only in their corresponding experience entries

#### Scenario: Employer names absent
- **WHEN** the published page is inspected outside the approved Experience entries
- **THEN** no current or past employer or client organisation is named

## ADDED Requirements

### Requirement: Experience is maintained in the single profile source
Experience entries SHALL be editable in the single profile content source. Each entry SHALL support a title and date range, and MAY include an employer, city-level location, and description. Each employment entry SHALL include its organization's local logo asset and organization name as its accessible text alternative. A non-employment entry SHALL NOT require or display an employer logo. The published entries SHALL reflect only the information supplied for this profile; missing start months, responsibilities, outcomes, and metrics SHALL NOT be inferred.

#### Scenario: Experience entries update from profile content
- **WHEN** an authorised maintainer updates an experience entry in the profile content and rebuilds the site
- **THEN** the Experience section reflects that update without separate presentation-code changes

#### Scenario: Date precision is preserved
- **WHEN** an experience date is supplied with year precision only
- **THEN** the page displays the year without inventing a month or duration

#### Scenario: Experience location is city-level
- **WHEN** an experience entry includes the supplied Pune location
- **THEN** the page displays it as "Pune, India" without a more precise address

#### Scenario: Employment logo is associated with its entry
- **WHEN** an employment entry is published
- **THEN** it uses the corresponding local organization logo and accessible organization name, while the career-break entry has no employer logo

### Requirement: Google Maps destination is configured and validated
The profile MAY provide an optional Google Maps URL for the Contact Me Map action. A configured URL SHALL be an absolute HTTPS URL on `www.google.com` with a path under `/maps/`. The approved exact coordinates MAY be present in this URL only.

#### Scenario: Approved Maps URL
- **WHEN** the supplied HTTPS Google Maps embed URL is configured
- **THEN** the profile build accepts it and the URL retains the approved destination

#### Scenario: Invalid Maps URL
- **WHEN** the configured Maps URL uses HTTP or points outside `www.google.com/maps/`
- **THEN** the profile build fails with an error identifying the invalid Maps URL

### Requirement: RiskWarden publishes supported skills separately from technologies
The RiskWarden project SHALL retain Python in its technologies and SHALL include a separate skills list containing Machine Learning, Predictive Modeling, Risk Modeling, and SME Collaboration. These labels SHALL remain grounded in the documented project category, predictive-modeling description, and collaboration with domain experts; no unprovided algorithms or libraries SHALL be inferred.

#### Scenario: RiskWarden skills and technology are maintained
- **WHEN** the RiskWarden project is published from the profile content source
- **THEN** Python remains listed as a technology and its skills include Machine Learning, Predictive Modeling, Risk Modeling, and SME Collaboration
