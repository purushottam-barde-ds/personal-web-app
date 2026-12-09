## MODIFIED Requirements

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

### Requirement: Social links and contact information are grouped
The page SHALL show a seventh content section named "Contact Me" after Gallery when contact or social information is configured. The section SHALL show the approved contact phone with the contact person's name. It SHALL present Call, LinkedIn, and YouTube as a left-aligned group of equal-sized icon controls with consistent spacing, interaction states, and accessible names. Activating the call icon or displayed number SHALL start a call on devices that support it. Each social icon SHALL open its configured destination in a new tab without giving the destination access to the opening page. The page SHALL retain configured LinkedIn and YouTube links in the fixed side rail on viewports 768px wide or wider, and the Hero MAY retain its LinkedIn call-to-action. The Footer SHALL NOT contain inline social links.

#### Scenario: Contact Me rendered
- **WHEN** the profile includes a contact phone and social URLs
- **THEN** the page shows Purushottam Barde, +91 95520 68704, and a left-aligned group of equal-sized Call, LinkedIn, and YouTube icon controls in the Contact Me section after Gallery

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
- **WHEN** a visitor taps the contact phone number
- **THEN** the device's dialler opens with +919552068704

#### Scenario: Visitor activates the displayed number
- **WHEN** a visitor activates the displayed +91 95520 68704 number on a device with dialler support
- **THEN** the device dialler opens for +919552068704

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
- **THEN** the Contact Me section renders any configured social icons but does not render an empty call action or empty phone text

#### Scenario: Side rail on wide screens
- **WHEN** the page is viewed at 768px wide or wider
- **THEN** the configured LinkedIn and YouTube links stay visible in a fixed side rail while the visitor scrolls

#### Scenario: Footer social placement
- **WHEN** the page footer is rendered
- **THEN** it contains location and copyright text without inline LinkedIn or YouTube links
