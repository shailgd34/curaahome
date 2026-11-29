# Figma Integration Rules

- Tooling: Figma MCP with authenticated session.
- Primary File: "Cüraa — Blend Beyond Ordinary".
- Token Mapping: Sync tokens from `figma/design-tokens.json` to Figma variable collections (Primitive Colors, Semantic Colors, Spacing, Radius).
- Typography: Use Figma Text Styles mirroring React typography scale.
- Components: Auto layout is mandatory for all structural components. Hug contents / Fill container preferred over fixed widths.
- Component Mapping: Keep `figma/component-mapping.json` up to date with exact node IDs and property contracts.
- Verification: Always inspect and verify return values from `use_figma` and `create_new_file`. Never fabricate IDs or fake successes.
