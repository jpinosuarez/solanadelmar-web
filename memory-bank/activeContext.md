# Active Context

## Current Phase
- **Phase 0 (Definitions):** Completed Blocks 0.1 & 0.2.
- **Phase 1 (Setup & CI/CD):** Completed and deployed to Cloudflare Workers Static Assets from GitHub `main`.
- **Phase 2 — Block 2.0 (UX/UI Spec & Prototype Approved):** Frozen and documented in Document 06 (expressiveness 6/10, 3-variant logo system, dual-image Hero collage, asymmetric Bento Portfolio, subtle organic curves, and mobile bottom sticky bar).
- **Active Execution:** Starting **Phase 2 — Block 2.1** on branch `feat/base-layout-navbar` (`BaseLayout.astro` with zero-cookie first-visit DE redirect, static UI atoms, `Navbar.astro` with `EN | DE` switcher, and thumb-friendly mobile bottom sticky bar).

## Open Pending Inputs (Tracked, Non-Blocking for Phases 2–3)
1. **Real Photography (Assigned to Solana this week):** 16–20 macro nail photos + 2 portraits + `§ 22 KUG` consents. Blocked before Phase 4 QA.
2. **Custom Domain (In evaluation this week):** Use `PUBLIC_SITE_URL` fallback `https://solanadelmar.example`.
3. **Final Vector SVG Export & Legal Impressum Details:** Pending before Phase 4 Go-Live.

## Next Immediate Step
Create branch `feat/base-layout-navbar` from `main` and implement `BaseLayout.astro`, UI atoms (`Button`, `BadgeStarburst`, `SectionHeading`, `SparkleIcon`), `Navbar.astro`, and mobile bottom sticky bar with 0 KB JS.