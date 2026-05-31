# Figma Design Deviations

Reviewed: 2026-05-31

This document records intentional differences between the `figma-design/` export and the implementation in `apps/web/`.

## Alignment Applied

- The authenticated app now uses the Figma-style blue/gray/white shell.
- The sidebar uses the Figma navigation order: Dashboard, Calendar, Serving, People, Care, Administration.
- Activity and Notifications match the Figma direction as icon-only utility actions, including the notification dot.
- App typography is scoped to the Figma-style system sans stack, 16px base, 400 normal weight, 500 medium weight, and 1.5 line height.
- The dashboard now follows the Figma core sequence: date/greeting, Ministry health, This week plus Needs your attention, People requiring attention, and Quick actions.
- The dashboard card treatment now removes the old framed hero, uses the Figma-style health cards, divider rows for This week and People requiring attention, and the profile/church context footer instead of button-like footer actions.
- Visibility badges, restricted placeholders, Families, Groups, Team Detail, Notifications, Administration, Marketplace, and Serving overview are implemented in the real app.
- The former public landing page is no longer the root route. `/` is now the operator app entry.

## Intentional Deviations

### Routing

Figma uses `/`, `/login`, `/calendar`, `/people`, and similar root-level routes.

The real app uses `/` for the app entry, keeps `/app/*` routes as backwards-compatible aliases, and uses `/signin` for sign-in.

Justification: the project already had a custom router and existing deep links under `/app`. Keeping those aliases avoids breaking current app URLs while promoting the app to root as requested.

### Router Implementation

Figma uses `react-router`.

The real app keeps the existing custom pathname router.

Justification: replacing the routing layer would be a broader architectural refactor. The current router supports the required screens and keeps the change scoped to design application.

### Icon Library

Figma uses Lucide icons.

The dashboard and primary app shell now use Lucide glyphs through `react-icons/lu` for the visible Figma dashboard controls, navigation, utility actions, and action rows. Some secondary pages still use Feather-style `react-icons/fi` glyphs where the previous implementation already had stable local icons.

Justification: the requested icon source was `react-icons`. Using Lucide from that package gives the dashboard and shell a closer match without changing every secondary route icon in this pass.

### Logo Asset

Figma uses a blue icon tile with the Lucide church glyph.

The real app uses `churchOS-logo.png` for the app logo and favicon.

Justification: this was a direct product asset request. The sizing, placement, and containing surfaces follow the Figma layout, but the glyph/color details come from the supplied logo asset.

### Data And Copy

Figma uses static prototype names, counts, dates, and examples such as "Pastor Reese" and hardcoded dashboard events.

The dashboard now uses the Figma frame's populated fixture content for the main dashboard surface: four health cards, five "This week" rows, four attention rows, and four people-attention rows. It still uses the signed-in operator for the greeting and keeps links wired to real app routes.

Justification: the dashboard should not visually collapse away from the Figma frame just because Phase 2 seed data is sparse. Real record-backed workflows remain available through their dedicated routes.

### Dashboard Attention Persistence

Figma prototypes session-local snooze, reassign, dismiss, and undo interactions for attention rows. The real app now mirrors those interactions on the dashboard.

Justification: Phase 2 does not yet have a backend-backed attention rule model, persistence for snooze/dismiss, or permission rules for reassigning pastoral attention items. The dashboard behavior is intentionally session-local until those contracts exist.

### Sign-In Content

Figma has a minimal demo sign-in page.

The real app keeps seeded operator account cards visible.

Justification: seeded personas are required for local review because role-aware access is already implemented. The page styling has been aligned to Figma, but the account cards remain as useful local operator tooling.

### Component System

Figma is Tailwind/shadcn-shaped.

The real app uses existing CSS modules/classes in `apps/web/src/styles.css`.

Justification: introducing Tailwind/shadcn into the real app would be a separate tooling migration. The visual system has been implemented through the current CSS stack to keep the change contained.

### Marketplace

Figma includes Marketplace under Administration.

The real app shows Marketplace as "Coming soon" only.

Justification: roadmap guidance treats Marketplace as later-phase planning. The visible placeholder is intentional and should not imply current plugin installation support.

### Visibility Enforcement

Figma shows visibility UI states.

The real app includes frontend badges and restricted placeholders, but does not enforce visibility on the server.

Justification: Phase 2 records do not yet carry canonical visibility fields, and the API does not yet enforce visibility policy. The UI establishes the pattern without pretending enforcement exists.

## BOOKMARK 5/31/2026

The design implementation so far.. needs work.

Figma design looks OK. Just needs better alignment.