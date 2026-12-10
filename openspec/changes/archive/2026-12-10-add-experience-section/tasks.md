## 1. Profile Data

- [x] 1.1 Add a typed optional experience-entry list to the profile model and verify TypeScript/build validation succeeds with the existing profile.
- [x] 1.2 Add the four supplied entries to the profile source in reverse chronological order, preserve year-only date precision, use “Pune, India” for supplied role locations, and include the career-break explanation; verify `npm run build` succeeds and the names appear only in their corresponding experience entries.

## 2. Experience Section

- [x] 2.1 Build a reusable Experience section that renders each configured entry's title, dates, employer/location when supplied, and description when supplied; verify all four entries render in the intended order.
- [x] 2.2 Place Experience after About and before Projects and include it conditionally in numbered navigation; verify the section and navigation item are omitted when experience data is absent.
- [x] 2.3 Style the entries as a responsive vertical timeline consistent with the existing page and verify at 320px and 375px widths that text does not overlap or create horizontal scrolling.

## 3. Verification

- [x] 3.1 Run `npm run build` and inspect the production preview to verify section order, date precision, employer placement, and responsive presentation.

## 4. Logos and Map Action

- [x] 4.1 Update the employment titles to “Senior Data Scientist (Gen AI)” and “Assistant Manager (Generative AI)”; add local official logo assets for Wolters Kluwer, VOIS, and Cybage Software and reference them from their matching entries; verify titles and logo references in the profile source.
- [x] 4.2 Render each employer logo with its matching timeline entry and accessible organization name, while showing no logo for the career break; verify all three logos and four entries in the production preview.
- [x] 4.3 Add the approved Google Maps destination to the profile content and validate it as an HTTPS Google Maps URL; verify invalid protocols or hosts fail validation and the approved coordinate string is confined to that URL.
- [x] 4.4 Add the fourth Map icon to Contact Me, conditionally shown when the Maps URL is configured and opening that URL in a new tab without opener access; verify its accessible name, target, and matching control dimensions.
- [x] 4.5 Rebuild and inspect desktop and 320px/375px previews to verify all Contact Me actions, logo layout, section numbering, and that coordinates are not visible page text.
- [x] 4.6 Keep Python in RiskWarden technologies and add Machine Learning, Predictive Modeling, Risk Modeling, and SME Collaboration to a separate Skills & methods list; verify the profile data preserves the distinct groups.
- [x] 4.7 Render project skills in their own labeled group, separate from technologies; verify RiskWarden shows the requested skills and Python in the correct groups in the production preview.
