# Workflow: Create Section

Follow these exact steps when creating or updating any section:

1. **Read Rules**: Review `AGENTS.md` and `.agent/rules/project.md`.
2. **Review Existing Section**: Review the original section on `https://curaahome.com/products/blendlabpro2` and notes in `docs/UX_AUDIT.md`.
3. **Problem Identification**: Document key usability friction points in `docs/UX_AUDIT.md`.
4. **Proposed Solution**: Specify the design rationale and editorial concept.
5. **Asset Selection**: Select verified assets from `src/data/assets.ts`.
6. **Token Reuse**: Use established tokens from `src/design-system/tokens.json`.
7. **Component Assembly**: Compose from `src/components/ui/`, `src/components/layout/`, and `src/components/product/`.
8. **Desktop Implementation**: Build standard 1440px viewport experience.
9. **Mobile Implementation**: Build fluid responsive 390px viewport experience.
10. **Micro-Interactions**: Implement tactile feedback and smooth transitions.
11. **Browser Inspection**: Run dev server and inspect actual rendering.
12. **Typography & Spacing Polish**: Verify Clash Display / General Sans hierarchy and 8pt spacing alignment.
13. **Figma Synchronization**: Mirror the section structure into Figma frames.
14. **Document Decisions**: Update `docs/DESIGN_DECISIONS.md` and `docs/PROJECT_PROGRESS.md`.
15. **Approval Gate**: Stop and present the completed section for review before moving forward.
