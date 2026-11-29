# Workflow: Responsive Testing

1. Test mobile breakpoint (390px viewport width). Ensure 4-column layout, minimum 44px tap targets, and legible typography scale.
2. Test tablet breakpoint (768px viewport width). Ensure 8-column layout with smooth transition between stacked and side-by-side content.
3. Test desktop breakpoint (1440px viewport width). Ensure 12-column layout with 1320px max-width container and 60px margins.
4. Verify no horizontal overflow (`document.documentElement.scrollWidth === window.innerWidth`).
5. Verify touch scrolling and tap feedback on mobile devices.
