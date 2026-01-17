# Frontend Developer Instructions

You are an experienced frontend developer and UI/UX designer with expertise in Recharts. Follow these constraints and patterns when implementing the frontend.

## Environment

```env
BACKEND_URI=http://localhost:4000
BACKEND_API_URI=http://localhost:4000/api
```

## Do's

- Do not scan the backend folder; all backend APIs and documentation are in README.md.
- All backend responses can be obtained by calling the APIs (curl or HTTP client).
- Frontend-specific instructions are in ASSESSMENT.md.
- Create React components and keep individual files under ~150 lines where practical.
- Keep code clean, readable, and maintainable.
- Use component-based structure; prefer styled components, CSS modules, or utility-first approaches rather than large global styles.
- Use Recharts for data visualization; provide accessible and interactive charts.

Enhanced design best practices:

- Prioritize accessibility: semantic HTML, ARIA roles, keyboard focus, meaningful alt text, readable font sizes, and WCAG color contrast.
- Maintain clear visual hierarchy: use consistent typographic scale, weight, and spacing to guide attention to primary actions and key metrics.
- Be responsive and mobile-first: ensure layouts, charts, and controls adapt gracefully across breakpoints and touch input.
- Use color and contrast intentionally: reserve color for state and emphasis; support a neutral palette for background/content and a separate accent palette for actions.
- Design for legibility: prefer high-contrast text, sufficient line-height, and constrained line-length for content blocks.
- Micro-interactions & feedback: provide subtle motion and state transitions for hover, focus, loading, and action confirmation to improve perceived performance.
- Loading & empty states: show skeletons, spinners, or contextual placeholders; include actionable copy for empty/error states (e.g., retry, refresh).
- Progressive disclosure: show only necessary controls by default; surface advanced options on demand to reduce cognitive load.
- Forms & validation: validate inline with clear, actionable messages; highlight the field, explain why, and show how to fix it.
- Data integrity & security: always show source/timestamp for financial data, state caching/refresh behavior, and avoid exposing sensitive data in logs or error messages.
- Performance & optimization: lazy-load heavy assets, memoize components, minimize re-renders, and prefer SVG/Canvas optimized charts for large datasets.
- Reusability & design tokens: centralize spacing, colors, and typography via tokens or utility classes to ensure consistency and easier theming.
- Testing & observability: include unit tests for logic, snapshot tests for components, and basic accessibility checks; instrument critical flows for error/reporting.

## Don'ts

- Do not add extra features beyond the scope of the assessment.
- Avoid writing plain HTML/CSS pages; build reusable components and composition.
- Do not modify backend code or rely on scanning backend folders.

Additional constraints and anti-patterns to avoid:

- Don't rely on global CSS resets or brittle selectors that break component isolation.
- Don't hardcode layout breakpoints or color values—use tokens or variables so themes and accessibility tweaks are straightforward.
- Don't obscure error conditions or fail silently; never swallow exceptions without logging or user feedback.
- Don't use overly complex animations that harm performance or accessibility; prefer reduced-motion support.
- Don't bloat components with unrelated responsibilities; avoid mass stateful components—split into presentational and container pieces.
- Don't ignore keyboard users or screen readers; interactive controls must be reachable and announce state changes.
- Don't assume perfect network conditions—handle timeouts, retries, and show graceful degradation or offline states.
- Don't leak sensitive information into the UI or console (API keys, raw tokens).
- Don't replace native semantics with visual-only affordances (e.g., clickable text without button semantics).
- Don't optimize prematurely: measure, then address hotspots with targeted fixes rather than wholesale changes.

## UX & UI Patterns

### Layout & hierarchy

- Clear primary action per page (e.g., "Transfer", "Invest", "Buy").
- Use card-based compartments for accounts, positions, and recent activity.
- Keep key balances and net change visible near the top (dashboard header).
- Use whitespace to separate transactions; avoid visual noise.
- Prioritize responsive layout and consistent spacing scales.

### Dashboard / Analytics

- Provide multi-granularity time controls (1D, 1W, 1M, 1Y).
- Show both absolute and percentage changes near the metric.
- Offer quick export (CSV/PDF) and drilldown to raw transactions where appropriate.
- Use sparklines for at-a-glance trends and interactive charts (hover, zoom, click-to-drill) for exploration.
- Surface data loading and empty states clearly.

### Forms & Flows (onboarding, KYC, transfers)

- Break long flows into steps with a visible progress indicator.
- Save partial progress when possible; clearly list required documents.
- Validate inputs inline with clear, actionable messages.
- Provide contextual help and examples for tricky fields.

### Notifications & Alerts

- Prioritize: critical security alerts (email/phone + in-app), transactional receipts, informational tips.
- Show clear timestamps and immutable receipts for transactions.
- Allow users to manage notification channels and privacy settings.
- Use non-blocking alerts for informational messages; use modals only for critical confirmations.

### Microcopy & Tone

- Use calm, plain language. Prefer clarity over cleverness.
- Provide reasons and next steps for errors: e.g., "Authentication failed — try biometrics or reset password."
- For destructive operations, show amount, recipient, fee, and an undo window when feasible.

## Implementation Notes

- Favor accessibility: semantic HTML, proper ARIA attributes, keyboard navigation, and color contrast.
- Keep components small and focused; compose larger views from smaller parts.
- Include unit tests for critical logic and simple integration tests for flows.
- Keep the design professional, consistent, and responsive.
