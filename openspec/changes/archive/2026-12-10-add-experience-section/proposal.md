## Why

The profile currently omits employment history, so visitors cannot follow the career progression behind the Senior Data Scientist designation. Adding a concise, readable Experience section will make the professional timeline and career break clear while keeping the profile's existing focus on projects and skills.

## What Changes

- Add an Experience section with four entries: Senior Data Scientist (Gen AI) at Wolters Kluwer; Assistant Manager (Generative AI) at VOIS; Data Scientist at Cybage Software; and the Apr 2019-Oct 2020 career break with UPSC Civil Services Examination preparation.
- Present roles in reverse chronological order, with employer, title, dates, and location where supplied.
- Show each employer's logo with its corresponding employment entry; the career-break entry has no employer logo.
- Add a fourth Map icon to Contact Me that opens the user-approved Google Maps destination in a new tab.
- Keep Python under RiskWarden technologies and add a separate Skills & methods group with Machine Learning, Predictive Modeling, Risk Modeling, and SME Collaboration.
- Update profile content rules to permit the employer names explicitly supplied for this experience history.
- Preserve the supplied date precision: show years only where months were not provided. Do not invent responsibilities, outcomes, or metrics. Keep map coordinates only inside the configured Maps URL, not in visible text.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `profile-page`: Add an Experience section to the required page order and define its visible content and presentation expectations.
- `profile-content`: Add editable experience entries to the single profile source and supersede the employer-name exclusion for the supplied employers.

## Impact

- Content model and data in `src/data/types.ts` and `src/data/profile.ts`, including RiskWarden skills, local organization logo assets, and the configured Maps URL.
- Experience logo rendering, RiskWarden skills, and Contact Me map action in `src/components/`, plus section and action configuration in `src/App.tsx`.
- Delta specifications for `profile-page` and `profile-content`.
