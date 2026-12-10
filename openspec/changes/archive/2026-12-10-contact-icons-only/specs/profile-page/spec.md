## MODIFIED Requirements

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
