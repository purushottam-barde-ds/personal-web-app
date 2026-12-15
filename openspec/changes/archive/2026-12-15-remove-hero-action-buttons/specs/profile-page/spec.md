## MODIFIED Requirements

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