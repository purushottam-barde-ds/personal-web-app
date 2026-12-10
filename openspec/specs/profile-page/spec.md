# profile-page Specification

## Purpose

Defines what the personal profile page shows to visitors: its sections, their order, and their content. Also covers how social links, responsive layout, and accessibility behave.

## Requirements

### Requirement: Hero section presents professional identity
The page SHALL open with a hero section that shows the portrait, the greeting "Hi, I am", the full name, the designation typed out once after "I'm a", city and country, the personal quote, and two call-to-action buttons: "View Projects" and "Connect on LinkedIn". The visitor SHALL see all of these without scrolling on a typical desktop viewport. Assistive technology SHALL announce the designation as plain text rather than letter by letter.

#### Scenario: Visitor opens the page
- **WHEN** a visitor loads the page
- **THEN** the hero shows the portrait, "Hi, I am", the name, "I'm a Senior Data Scientist" once typing completes, "City, Country", the personal quote, and both buttons

#### Scenario: View Projects button
- **WHEN** a visitor activates "View Projects"
- **THEN** the page scrolls to the Projects section

#### Scenario: Connect on LinkedIn button
- **WHEN** a visitor activates "Connect on LinkedIn"
- **THEN** the LinkedIn profile opens in a new tab

#### Scenario: Screen reader reads the designation
- **WHEN** a screen reader reaches the typed designation
- **THEN** it announces "Senior Data Scientist" once, as a whole phrase

#### Scenario: Quote is not provided
- **WHEN** the profile content has no quote
- **THEN** the hero renders without an empty quote block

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

### Requirement: Projects section shows contributions
The page SHALL show each project with its name, a short description, and my key contributions. It SHALL show the technologies used when they are provided. A project MAY include a public link. Projects SHALL NOT name any employer or client organisation.

#### Scenario: Project with link
- **WHEN** a project has a public link
- **THEN** the project shows a link that opens in a new tab

#### Scenario: Project without link
- **WHEN** a project has no public link
- **THEN** the project renders without a link and without a broken anchor

#### Scenario: Project without technologies
- **WHEN** a project has no technologies listed
- **THEN** the project renders without an empty technologies row

### Requirement: Technical skills are grouped and shown with icons
The page SHALL show technical skills grouped under category headings. On larger screens, the skill categories SHALL form a balanced two-column layout, and on small screens they SHALL stack into a single column. Each skill SHALL appear as a compact icon-led item containing a tool logo or representative outline icon followed by a text label. The icon sizes and label alignment SHALL be consistent across every item. Icons SHALL be decorative, so assistive technology announces only the text label.

#### Scenario: Grouped skills
- **WHEN** the page loads
- **THEN** each skill category heading is shown with its skill items beneath it

#### Scenario: Skill chip read by a screen reader
- **WHEN** a screen reader reaches a skill item
- **THEN** it announces only the skill's text label

#### Scenario: Grouped skills on desktop
- **WHEN** the page is viewed at 768px wide or wider
- **THEN** skill categories are distributed across two balanced columns and each group shows compact icon-led skill items

#### Scenario: Grouped skills on mobile
- **WHEN** the page is viewed below 768px wide
- **THEN** skill categories stack in one column without horizontal scrolling and retain the same icon-to-label alignment

#### Scenario: Skill item read by a screen reader
- **WHEN** a screen reader reaches a skill item
- **THEN** it announces only the skill's text label

#### Scenario: Consistent skill icons
- **WHEN** different skills are rendered together
- **THEN** their icons occupy the same visual dimensions and their labels share one alignment pattern

### Requirement: Education shows qualifications and years only
The page SHALL list each qualification with its passing year. It SHALL NOT show institution names.

#### Scenario: Education rendered
- **WHEN** the page loads
- **THEN** each education entry reads like "Bachelor of Engineering, Mechanical Engineering – 2019"

### Requirement: Professional and personal interests are distinguished
The page SHALL show professional interests and personal interests as two separately labelled groups.

#### Scenario: Both interest groups present
- **WHEN** both interest lists have entries
- **THEN** the page shows a "Professional interests" group and a "Personal interests" group with their own items

### Requirement: Gallery shows personal photos
The page SHALL show gallery photos in a grid that adapts to the screen width. Every photo SHALL have descriptive alternative text. Photos below the first screen SHALL load only as the visitor scrolls near them. Each photo SHALL keep its space reserved while loading so the layout does not shift.

#### Scenario: Gallery on mobile
- **WHEN** the gallery is viewed at 375px wide
- **THEN** the photos are shown in a single or double column without horizontal scrolling

#### Scenario: Gallery photo alt text
- **WHEN** assistive technology reads a gallery photo
- **THEN** it announces that photo's descriptive alternative text

### Requirement: Social links and contact information are grouped
The page SHALL show a seventh content section named "Contact Me" after Gallery when contact or social information is configured. The section SHALL NOT show the contact person's name, the phone number, or a "Phone" label as visible text. It SHALL present Call, LinkedIn, and YouTube as a left-aligned group of equal-sized icon controls with consistent spacing, interaction states, and accessible names. Activating the Call icon SHALL start a call to the approved contact number on devices that support it. Each social icon SHALL open its configured destination in a new tab without giving the destination access to the opening page. The page SHALL retain configured LinkedIn and YouTube links in the fixed side rail on viewports 768px wide or wider, and the Hero MAY retain its LinkedIn call-to-action. The Footer SHALL NOT contain inline social links.

#### Scenario: Contact Me rendered
- **WHEN** the profile includes a contact phone and social URLs
- **THEN** the Contact Me section after Gallery shows only a left-aligned group of equal-sized Call, LinkedIn, and YouTube icon controls

#### Scenario: Name and number not shown as text
- **WHEN** the Contact Me section is rendered
- **THEN** its visible text does not include "Purushottam Barde", "+91 95520 68704", or a "Phone" label

#### Scenario: Contact Me navigation
- **WHEN** the Contact Me section is rendered
- **THEN** numbered navigation includes it as the seventh navigable content section

#### Scenario: Contact action sizes and alignment
- **WHEN** the visitor views the Contact Me action group
- **THEN** the Call, LinkedIn, and YouTube controls have matching dimensions, matching icon dimensions, and one consistent left edge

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

#### Scenario: Screen reader announces contact action
- **WHEN** a screen reader user focuses a Contact Me action control
- **THEN** it announces a name identifying Call, LinkedIn, or YouTube without relying on the icon alone

#### Scenario: Screen reader announces social link
- **WHEN** a screen reader user focuses the YouTube icon link in Contact Me
- **THEN** it is announced with a name that identifies YouTube

#### Scenario: Keyboard focus is visible
- **WHEN** a keyboard user focuses any Contact Me action control
- **THEN** the control receives a visible focus indicator while retaining the same size and layout

#### Scenario: Social link not configured
- **WHEN** a social URL is missing from the profile content
- **THEN** that icon is not rendered in Contact Me or the side rail

#### Scenario: Contact information absent
- **WHEN** the contact phone is missing
- **THEN** the Contact Me section renders any configured social icons but does not render an empty call action

#### Scenario: Side rail on wide screens
- **WHEN** the page is viewed at 768px wide or wider
- **THEN** the configured LinkedIn and YouTube links stay visible in a fixed side rail while the visitor scrolls

#### Scenario: Footer social placement
- **WHEN** the page footer is rendered
- **THEN** it contains location and copyright text without inline LinkedIn or YouTube links

### Requirement: Site navigation
The page SHALL have a fixed top navigation bar with numbered links ("01. About", "02. Projects", and so on) to every rendered section, in page order. Links to omitted sections SHALL NOT be shown. Below 768px wide, the links SHALL be in a menu that opens from a labelled button. The menu SHALL close when a link is chosen or Escape is pressed. While the menu is open, keyboard focus SHALL stay inside it.

#### Scenario: Navigate to a section
- **WHEN** a visitor activates "03. Skills"
- **THEN** the page scrolls to the Technical Skills section, and the section heading is not hidden behind the fixed bar

#### Scenario: Mobile menu
- **WHEN** a visitor at 375px wide activates the menu button
- **THEN** the numbered links appear, the button reports its expanded state to assistive technology, and pressing Escape closes the menu and returns focus to the button

### Requirement: Brief loading screen
The page SHALL show a "PB" monogram loading screen for no longer than 1 second after the page starts loading, and then reveal the page. The loading screen SHALL NOT be shown to visitors who prefer reduced motion. Page content SHALL be present in the document while the loading screen is visible.

#### Scenario: Loading screen duration
- **WHEN** a visitor loads the page
- **THEN** the monogram disappears and the page is visible within 1 second

#### Scenario: Reduced motion skips the loading screen
- **WHEN** a visitor whose device prefers reduced motion loads the page
- **THEN** the page is shown immediately without the loading screen

### Requirement: Decorative motion respects user preferences
The page SHALL show a twinkling starfield behind all content and mouse-reactive particles behind the hero. Sections SHALL fade and slide in as they scroll into view, and cards and skill tiles SHALL lift on hover. Background animations SHALL be hidden from assistive technology and SHALL NOT intercept clicks or taps. When the visitor prefers reduced motion, all of these effects SHALL be disabled, the designation SHALL appear without typing, and all content SHALL be shown in its final state. Content SHALL become visible even if animations fail to run.

#### Scenario: Scroll reveal
- **WHEN** a section scrolls into view
- **THEN** it fades and slides into place once

#### Scenario: Reduced motion
- **WHEN** a visitor whose device prefers reduced motion loads the page
- **THEN** there is no starfield animation, no particles, no scroll reveal, no hover lift, and no typing, and all content is visible immediately

#### Scenario: Background does not block interaction
- **WHEN** a visitor clicks a link that sits over the starfield or particle canvas
- **THEN** the link activates normally

#### Scenario: Background tab
- **WHEN** the page's browser tab is hidden
- **THEN** the background animations pause

### Requirement: Responsive layout
The page SHALL be usable from 320px wide up to large desktop widths without horizontal scrolling.

#### Scenario: Mobile viewport
- **WHEN** the page is viewed at 375px wide
- **THEN** all sections stack into a single column and no content overflows horizontally

### Requirement: Accessible structure
The page SHALL use semantic landmarks and one top-level heading containing the person's name. Text SHALL meet WCAG 2.1 AA colour contrast. The portrait SHALL have alternative text. All interactive elements SHALL be reachable and visibly focused using the keyboard alone.

#### Scenario: Keyboard navigation
- **WHEN** a visitor tabs through the page
- **THEN** every link receives a visible focus indicator in document order

#### Scenario: Portrait alt text
- **WHEN** assistive technology reads the portrait
- **THEN** it announces alternative text that includes the person's name
