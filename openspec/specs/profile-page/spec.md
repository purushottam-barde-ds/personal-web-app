# profile-page Specification

## Purpose

Defines what the personal profile page shows to visitors: its sections, their order, and their content. Also covers how social links, responsive layout, and accessibility behave.

## Requirements

### Requirement: Hero section presents professional identity
The page SHALL open with a hero section that shows the portrait, the greeting "Hi, I am", the full name, the designation typed out once after "I'm a", city and country, and the personal quote. The hero SHALL NOT show the "View Projects" or "Connect on LinkedIn" buttons. The visitor SHALL see the hero content without scrolling on a typical desktop viewport. Assistive technology SHALL announce the designation as plain text rather than letter by letter.

#### Scenario: Visitor opens the page
- **WHEN** a visitor loads the page
- **THEN** the hero shows the portrait, "Hi, I am", the name, "I'm a Senior Data Scientist" once typing completes, "City, Country", and the personal quote without the two buttons

#### Scenario: View Projects button
- **WHEN** the hero is rendered
- **THEN** it does not show a "View Projects" button

#### Scenario: Connect on LinkedIn button
- **WHEN** the hero is rendered
- **THEN** it does not show a "Connect on LinkedIn" button

#### Scenario: Screen reader reads the designation
- **WHEN** a screen reader reaches the typed designation
- **THEN** it announces "Senior Data Scientist" once, as a whole phrase

#### Scenario: Quote is not provided
- **WHEN** the profile content has no quote
- **THEN** the hero renders without an empty quote block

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

### Requirement: About section shows a short bio
The page SHALL show the bio in an About section. The About section SHALL NOT show a hometown, date of birth, or contact information.

#### Scenario: Bio rendered
- **WHEN** the page loads
- **THEN** the About section shows the bio text from the profile content

#### Scenario: Personal details absent
- **WHEN** the profile content includes hometown, date of birth, or a contact phone
- **THEN** the About section does not show those values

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
The page SHALL show a Contact Me section after Gallery when a contact phone, contact email, social URL, or Google Maps URL is configured. The section SHALL NOT show the contact person's name, phone number, contact email address, or a "Phone" label as visible text. It SHALL present each configured Call, LinkedIn, YouTube, Map, and Email action, in that order, as a left-aligned group of equal-sized icon controls with consistent spacing, interaction states, and accessible names. Hovering over an action in Contact Me or the side rail SHALL NOT display its destination in the browser's link-status preview. This SHALL NOT be treated as a guarantee that destinations are secret. All icons in the Contact Me action group SHALL use the same theme-based foreground color and shared hover accent; icons SHALL NOT use brand-specific colors that conflict with the page theme. The Email action SHALL use the Gmail brand icon. Activating the Call icon SHALL start a call to the approved contact number on devices that support it. Activating the Email icon SHALL open the approved contact email in the visitor's email application through a `mailto:` URL. Each social icon SHALL open its configured destination in a new tab without giving the destination access to the opening page. When a Google Maps URL is configured, the Map icon SHALL open a new tab on the profile site that displays the configured Maps URL in an iframe instead of navigating directly to that URL. The iframe SHALL have an accessible title and adapt to the viewport. On viewports 768px wide or wider, the fixed left side rail SHALL display the same configured actions in the same order as Contact Me, with equivalent destinations, behavior, and accessible names. Below 768px the side rail SHALL remain hidden. The Footer SHALL NOT contain inline social links.

#### Scenario: Contact Me rendered
- **WHEN** the profile includes a contact phone, contact email, LinkedIn and YouTube URLs, and a Google Maps URL
- **THEN** the Contact Me section after Gallery shows a left-aligned group of equal-sized Call, LinkedIn, YouTube, Map, and Email icon controls in that order

#### Scenario: Name and number not shown as text
- **WHEN** the Contact Me section is rendered
- **THEN** its visible text does not include "Purushottam Barde", "+91 95520 68704", or a "Phone" label

#### Scenario: Destination preview on hover
- **WHEN** a visitor hovers over any contact action in Contact Me or the side rail
- **THEN** the browser's link-status preview does not display its phone number, email address, or destination URL

#### Scenario: Contact Me navigation
- **WHEN** the Contact Me section is rendered
- **THEN** numbered navigation includes it at its position in page order, as the eighth content section when all preceding optional sections are present

#### Scenario: Contact action sizes and alignment
- **WHEN** the visitor views the Contact Me action group
- **THEN** all configured controls have matching dimensions, matching icon dimensions, and one consistent left edge

#### Scenario: Contact action icon colors
- **WHEN** the visitor views the configured Contact Me icons
- **THEN** all icons use the same theme-based foreground color and shared hover accent, without a Gmail-specific red fill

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
- **THEN** the Map icon is not rendered in Contact Me or the side rail

#### Scenario: Contact email not configured
- **WHEN** a contact email is missing from the profile content
- **THEN** the Email icon is not rendered in Contact Me or the side rail

#### Scenario: Contact information absent
- **WHEN** the contact phone is missing
- **THEN** the Contact Me section and side rail render any configured social, Email, and Map icons but do not render an empty Call action

#### Scenario: Side rail on wide screens
- **WHEN** the page is viewed at 768px wide or wider with all contact actions configured
- **THEN** Call, LinkedIn, YouTube, Map, and Email icons stay visible in that top-to-bottom order in a fixed left side rail while the visitor scrolls

#### Scenario: Side rail with partial contact information
- **WHEN** only some contact actions are configured
- **THEN** the side rail shows exactly those actions in the same relative order as Contact Me, including when no social URLs are configured

#### Scenario: No contact actions configured
- **WHEN** no contact phone, social URL, Google Maps URL, or contact email is configured
- **THEN** no empty side rail is rendered

#### Scenario: Side rail action behavior
- **WHEN** a visitor activates a side rail action
- **THEN** it has the same destination, new-tab behavior, and protection against access to the opening page as the corresponding Contact Me action

#### Scenario: Side rail accessibility
- **WHEN** a keyboard or screen reader user reaches a side rail action
- **THEN** the action has an accessible name identifying its purpose and a visible keyboard focus indicator

#### Scenario: Side rail on narrow screens
- **WHEN** the page is viewed below 768px wide
- **THEN** the side rail is hidden and the Contact Me actions remain available in their section

#### Scenario: Footer social placement
- **WHEN** the page footer is rendered
- **THEN** it contains location and copyright text without inline LinkedIn or YouTube links

### Requirement: Footer location appears below the profile name
The footer SHALL display the copyright line containing the profile name first, with the current city and country on a separate line below it.

#### Scenario: Footer location order
- **WHEN** the page footer is rendered
- **THEN** the copyright and profile-name line appears before the location line, which shows "Pune, India"

### Requirement: Experience section presents a readable career timeline
The page SHALL show each configured experience entry with its role or entry title and date range. Employment entries SHALL also show the supplied employer, corresponding organization logo, and city-level location. The logo SHALL have an accessible text alternative identifying its organization. The career-break entry SHALL show its supplied explanation and SHALL NOT show an employer logo. Entries SHALL appear in reverse chronological order. The Experience section SHALL appear after About and before Projects, and SHALL have a matching numbered navigation item when present.

#### Scenario: Experience entries rendered
- **WHEN** the profile contains experience entries
- **THEN** the Experience section shows the configured role or entry title and date range, employer, corresponding logo, and location where supplied, and the career-break explanation without a logo where supplied

#### Scenario: Experience order
- **WHEN** a visitor views the Experience section
- **THEN** entries are displayed from most recent to oldest

#### Scenario: Experience section omitted
- **WHEN** the profile has no experience entries
- **THEN** the Experience section and its navigation item are omitted

#### Scenario: Experience section on a narrow viewport
- **WHEN** the page is viewed at 375px wide
- **THEN** every experience entry remains readable without horizontal scrolling or overlapping content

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
