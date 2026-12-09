## MODIFIED Requirements

### Requirement: Sections appear in profile-led order
The page SHALL show its content sections in this order after the Hero: About, Projects, Technical Skills, Education, Interests, Gallery, Contact Me, followed by the Footer. The page SHALL NOT include an employment, experience, achievements, or awards section.

#### Scenario: Section order
- **WHEN** a visitor scrolls from top to bottom
- **THEN** the page shows Hero, About, Projects, Technical Skills, Education, Interests, Gallery, Contact Me, and Footer in that order

#### Scenario: No achievements section
- **WHEN** the page loads
- **THEN** there is no Achievements & Awards section and no navigation link to one

#### Scenario: Optional section has no content
- **WHEN** an optional list (projects, education, professional interests, personal interests, gallery, or social links) or the contact phone is empty
- **THEN** the related section is omitted if it has no remaining content and no empty heading is shown

### Requirement: About section shows a short bio
The page SHALL show the bio in an About section. The About section SHALL NOT show a hometown, date of birth, or contact information.

#### Scenario: Bio rendered
- **WHEN** the page loads
- **THEN** the About section shows the bio text from the profile content

#### Scenario: Personal details absent
- **WHEN** the profile content includes hometown, date of birth, or a contact phone
- **THEN** the About section does not show those values

### Requirement: Social links and contact information are grouped
The page SHALL show a seventh content section named "Contact Me" after Gallery when contact or social information is configured. The section SHALL show the approved contact phone with the contact person's name and SHALL render the LinkedIn and YouTube links when provided. The phone number SHALL be a link that starts a call on devices that support it. Each social link SHALL open in a new tab without giving the destination access to the opening page and SHALL have an accessible name that identifies the network. The page SHALL also retain configured LinkedIn and YouTube links in the fixed side rail on viewports 768px wide or wider, and the Hero MAY retain its LinkedIn call-to-action. The Footer SHALL NOT contain inline social links.

#### Scenario: Contact Me rendered
- **WHEN** the profile includes a contact phone and social URLs
- **THEN** the page shows the approved phone contact plus LinkedIn and YouTube links in the Contact Me section after Gallery

#### Scenario: Contact Me navigation
- **WHEN** the Contact Me section is rendered
- **THEN** numbered navigation includes it as the seventh navigable content section

#### Scenario: Visitor taps the phone number on a mobile device
- **WHEN** a visitor taps the contact phone number
- **THEN** the device's dialler opens with +919420911612

#### Scenario: Visitor clicks LinkedIn
- **WHEN** a visitor activates the LinkedIn link in Contact Me
- **THEN** the LinkedIn profile opens in a new tab and the opened page cannot control the original tab

#### Scenario: Screen reader announces social link
- **WHEN** a screen reader user focuses the YouTube icon link in Contact Me
- **THEN** it is announced with a name that identifies YouTube

#### Scenario: Social link not configured
- **WHEN** a social URL is missing from the profile content
- **THEN** that link is not rendered in Contact Me or the side rail

#### Scenario: Contact information absent
- **WHEN** the contact phone is missing
- **THEN** the Contact Me section renders any configured social links but does not render an empty phone contact block

#### Scenario: Side rail on wide screens
- **WHEN** the page is viewed at 768px wide or wider
- **THEN** the configured LinkedIn and YouTube links stay visible in a fixed side rail while the visitor scrolls

#### Scenario: Footer social placement
- **WHEN** the page footer is rendered
- **THEN** it contains location and copyright text without inline LinkedIn or YouTube links
