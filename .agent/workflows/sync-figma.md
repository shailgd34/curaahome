# Workflow: Sync Figma

1. Ensure Figma MCP session is active via `whoami`.
2. Ensure tokens in `figma/design-tokens.json` match `src/design-system/tokens.json`.
3. Verify variable collections and text styles in Figma file.
4. Create or update Figma components matching React specifications.
5. Record node IDs and property mappings in `figma/component-mapping.json`.
6. Validate by checking returned node metadata or screenshot.
