## ADDED Requirements

### Requirement: Published selections are curated
The profile content source SHALL publish exactly two projects: Charlie Chatbot and RiskWarden. It SHALL publish exactly two professional interests: Generative AI and agentic AI, and Data storytelling. The source SHALL NOT include InsureTrust, Natural language processing, or Applied machine learning in their respective published lists.

#### Scenario: Project selection rendered
- **WHEN** the page is built from the profile content
- **THEN** Projects renders Charlie Chatbot and RiskWarden and does not render InsureTrust

#### Scenario: Professional interest selection rendered
- **WHEN** the page is built from the profile content
- **THEN** Professional interests renders only "Generative AI and agentic AI" and "Data storytelling"

#### Scenario: Curated lists remain editable
- **WHEN** an authorised maintainer updates either retained project or professional interest in the single profile content source
- **THEN** the built page reflects the update without separate presentation-code changes
