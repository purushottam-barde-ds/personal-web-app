## MODIFIED Requirements

### Requirement: Sections appear in profile-led order
The page SHALL show its content sections in this order after the Hero: About, Experience, Projects, Technical Skills, Education, Interests, Gallery, Contact Me, followed by the Footer. The page SHALL NOT include achievements or awards sections.

#### Scenario: Section order
- **WHEN** a visitor scrolls from top to bottom
- **THEN** the page shows Hero, About, Experience, Projects, Technical Skills, Education, Interests, Gallery, Contact Me, and Footer in that order

#### Scenario: No achievements section
- **WHEN** the page loads
- **THEN** there is no Achievements & Awards section and no navigation link to one

#### Scenario: Optional section has no content
- **WHEN** an optional section has no content, or no Contact Me action (contact phone, contact email, social URL, or Google Maps URL) is configured
- **THEN** its section and navigation item are omitted and no empty heading is shown

### Requirement: Projects section shows contributions
The page SHALL show each project with its name, a short description, and its key contributions. It SHALL display provided technology and skill labels together in one chip group with the same visual style. Skills SHALL follow technologies when both are provided, and SHALL NOT have a separate heading or differently styled group. A project MAY include a public link. Projects SHALL NOT name any employer or client organisation.

#### Scenario: Project with link
- **WHEN** a project has a public link
- **THEN** the project shows a link that opens in a new tab

#### Scenario: Project without link
- **WHEN** a project has no public link
- **THEN** the project renders without a link and without a broken anchor

#### Scenario: Project without technologies
- **WHEN** a project has no technologies listed
- **THEN** the project renders without an empty technologies row

#### Scenario: Project skills are distinct from technologies
- **WHEN** a project provides both technologies and skills
- **THEN** the page shows both sets of labels together in one chip group with consistent font and color, and no separate skills heading

#### Scenario: RiskWarden skills rendered
- **WHEN** the RiskWarden project is rendered
- **THEN** Python, Machine Learning, Predictive Modeling, Risk Modeling, and SME Collaboration appear as matching chips in one group without a separate Skills & methods heading

### Requirement: Social links and contact information are grouped
The page SHALL show a Contact Me section after Gallery when a contact phone, contact email, social URL, or Google Maps URL is configured. The section SHALL NOT show the contact person's name, phone number, contact email address, or a "Phone" label as visible text. It SHALL present each configured Call, Email, LinkedIn, YouTube, and Map action as a left-aligned group of equal-sized icon controls with consistent spacing, interaction states, and accessible names. The Email action SHALL use the Gmail brand icon. Activating the Call icon SHALL start a call to the approved contact number on devices that support it. Activating the Email icon SHALL open the approved contact email in the visitor's email application through a `mailto:` link. Each social icon SHALL open its configured destination in a new tab without giving the destination access to the opening page. When a Google Maps URL is configured, the Map icon SHALL open a new tab on the profile site that displays the configured Maps URL in an iframe instead of navigating directly to that URL. The iframe SHALL have an accessible title and adapt to the viewport. The page SHALL retain configured LinkedIn and YouTube links in the fixed side rail on viewports 768px wide or wider, and the Hero MAY retain its LinkedIn call-to-action. The Footer SHALL NOT contain inline social links.

#### Scenario: Contact Me rendered
- **WHEN** the profile includes a contact phone, contact email, LinkedIn and YouTube URLs, and a Google Maps URL
- **THEN** the Contact Me section after Gallery shows a left-aligned group of equal-sized Call, Email, LinkedIn, YouTube, and Map icon controls

#### Scenario: Name and number not shown as text
- **WHEN** the Contact Me section is rendered
- **THEN** its visible text does not include "Purushottam Barde", "+91 95520 68704", or a "Phone" label

#### Scenario: Contact Me navigation
- **WHEN** the Contact Me section is rendered
- **THEN** numbered navigation includes it at its position in page order, as the eighth content section when all preceding optional sections are present

#### Scenario: Contact action sizes and alignment
- **WHEN** the visitor views the Contact Me action group
- **THEN** all configured controls have matching dimensions, matching icon dimensions, and one consistent left edge

#### Scenario: Visitor activates the call icon
- **WHEN** a visitor activates the Call icon on a device with dialler support
- **THEN** the device dialler opens for +919552068704

#### Scenario: Visitor taps the phone number on a mobile device
- **WHEN** a visitor on a mobile device wants to call from the Contact Me section
- **THEN** they tap the Call icon, because no number text is shown, and the device's dialler opens with +919552068704

#### Scenario: Visitor activates the displayed number
- **WHEN** the Contact Me section is rendered
- **THEN** there is no displayed number to activate, and the Call icon is the only call action in the section

#### Scenario: Visitor clicks LinkedIn
- **WHEN** a visitor activates the LinkedIn icon in Contact Me
- **THEN** the LinkedIn profile opens in a new tab and the opened page cannot control the original tab

#### Scenario: Visitor activates Email
- **WHEN** a visitor activates the Email icon
- **THEN** the visitor's email application opens a new message addressed to the approved contact email

#### Scenario: Email action uses Gmail branding
- **WHEN** a contact email is configured
- **THEN** the Email action displays the Gmail brand icon and has an accessible name identifying the Email action

#### Scenario: Visitor clicks Map
- **WHEN** a visitor activates the Map icon
- **THEN** a new tab opens on the profile site's map view and displays the configured Google Maps URL inside an iframe

#### Scenario: Map iframe is accessible and responsive
- **WHEN** a screen reader user reaches the map view or a visitor views it on a narrow screen
- **THEN** the iframe has a descriptive accessible title and fits the available viewport without horizontal scrolling

#### Scenario: Screen reader announces contact action
- **WHEN** a screen reader user focuses a Contact Me action control
- **THEN** it announces a name identifying Call, Email, LinkedIn, YouTube, or Map without relying on the icon alone

#### Scenario: Screen reader announces social link
- **WHEN** a screen reader user focuses the YouTube icon link in Contact Me
- **THEN** it is announced with a name that identifies YouTube

#### Scenario: Keyboard focus is visible
- **WHEN** a keyboard user focuses any Contact Me action control
- **THEN** the control receives a visible focus indicator while retaining the same size and layout

#### Scenario: Social link not configured
- **WHEN** a social URL is missing from the profile content
- **THEN** that icon is not rendered in Contact Me or the side rail

#### Scenario: Map URL not configured
- **WHEN** a Google Maps URL is missing from the profile content
- **THEN** the Map icon is not rendered

#### Scenario: Contact email not configured
- **WHEN** a contact email is missing from the profile content
- **THEN** the Email icon is not rendered

#### Scenario: Contact information absent
- **WHEN** the contact phone is missing
- **THEN** the Contact Me section renders any configured social and Map icons but does not render an empty Call action

#### Scenario: Side rail on wide screens
- **WHEN** the page is viewed at 768px wide or wider
- **THEN** the configured LinkedIn and YouTube links stay visible in a fixed side rail while the visitor scrolls

#### Scenario: Footer social placement
- **WHEN** the page footer is rendered
- **THEN** it contains location and copyright text without inline LinkedIn or YouTube links

## ADDED Requirements

### Requirement: Footer location appears below the profile name
The footer SHALL display the copyright line containing the profile name first, with the current city and country on a separate line below it.

#### Scenario: Footer location order
- **WHEN** the page footer is rendered
- **THEN** the copyright and profile-name line appears before the location line, which shows "Pune, India"
