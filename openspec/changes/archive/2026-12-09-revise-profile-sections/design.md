## Context

The page currently renders About, Projects, Technical Skills, Education, Interests, and Gallery from the single profile source. About owns three personal-detail tiles, while inline social links are in the footer and icon-only links are repeated through the existing side rail. The project and professional-interest lists are also broader than the requested public set.

The change must preserve the established fixed navigation, responsive layout, accessibility, validation, and reduced-motion behavior. See `proposal.md` for the motivation and `specs/profile-page/spec.md` plus `specs/profile-content/spec.md` for the behavioral contract.

## Goals / Non-Goals

**Goals:**
- Keep content decisions in `src/data/profile.ts` while assigning display responsibility to the correct section component.
- Reuse the existing `Section` and `SocialLinks` contracts for the Contact Me section and external-link accessibility.
- Preserve the current public content types and validation, including optional hometown, date of birth, and contact values that may remain unused in the presentation.

**Non-Goals:**
- Add an email form, backend, analytics, or outbound email service.
- Remove the existing Hero LinkedIn call-to-action or the wide-screen fixed social side rail.
- Rename or redesign unrelated sections.

## Decisions

### Simplify About to biography-only presentation

`About` will read only `profile.bio`. The hometown, date-of-birth formatter, personal-detail grid, and phone link logic will be removed from that component.

Rationale: The section no longer owns personal/contact details, and retaining dead formatting logic would make the privacy intent less clear.

Alternative considered: Keep rendering code behind a display flag. Rejected because no current or planned requirement needs hidden configurable tiles, and the flag would add state without user value.

### Add Contact Me as a dedicated seventh content section

A dedicated `Contact` component will use `Section` with `id="contact"` and title `Contact Me`. It will render the configured phone contact and reuse `SocialLinks` in pill mode. The component will return no section when neither contact nor social data is available.

Rationale: Contact information is one coherent destination for both direct and social actions and can participate in the existing numbered-navigation model.

Alternative considered: Repurpose the footer as the contact section. Rejected because the footer is structurally distinct, does not participate in current section navigation, and the requested behavior is explicitly a seventh section.

### Move inline social ownership without duplicating link rules

`App` will remove `SocialLinks` from the footer, render the new Contact section after Gallery, and add Contact Me to the section candidates. `SideRail` will continue using the same `SocialLinks` component in icon mode, and the Hero LinkedIn call-to-action remains unchanged.

Rationale: Reusing `SocialLinks` keeps URLs, accessible names, `target`, and `rel` behavior consistent across Contact Me and the side rail.

Alternative considered: Duplicate social anchors inside Contact Me. Rejected because it would create inconsistent safety and accessibility behavior.

### Curate the published source lists directly

`profile.projects` will retain Charlie Chatbot and RiskWarden only, and `profile.professionalInterests` will retain Generative AI and agentic AI plus Data storytelling. Hometown, date-of-birth, and contact fields may remain optional in the source because the existing privacy validation and type model do not require rendering every optional field.

Rationale: The profile source remains the only editable content location, while presentation decides which supported fields are visible.

Alternative considered: Remove unused hometown/date-of-birth fields from the type and validation model. Deferred because the request only changes About presentation and preserving optional source support avoids an unrelated contract migration.

## Risks / Trade-offs

- [Risk] A previously optional section may disappear if Contact Me has no contact or social values. → Keep the section conditional and ensure navigation candidates use the same availability check as rendering.
- [Risk] Social links could remain in the footer through stale composition. → Add implementation verification that the footer contains no LinkedIn or YouTube anchors.
- [Risk] Section numbering can drift when optional content is omitted. → Continue deriving navigation numbers from rendered candidates and pass the computed number into each section.
- [Risk] Removing the personal-detail cards changes About height. → Verify the remaining bio layout at mobile and desktop widths without adding substitute decorative content.

## Migration Plan

1. Update the profile source lists to remove the excluded project and professional interests.
2. Remove personal-detail rendering from About and introduce the Contact Me component.
3. Update App composition, navigation candidates, and footer placement.
4. Run the profile validation, type/build checks, and focused responsive/accessibility checks before deployment.

Rollback consists of restoring the prior profile entries and component composition; no persisted data migration is involved because this is a static frontend content change.
