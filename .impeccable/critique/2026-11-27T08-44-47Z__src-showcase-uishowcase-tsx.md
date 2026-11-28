---
target: review the ui
total_score: 26
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 4
target_identity: "file:/home/davood/Workspace/01_Work/04-Vertigis-Web/vsw-ui/src/showcase/UiShowcase.tsx"
target_fingerprint: "sha256:02f50578bb32c059be71f2209fa6637ba24748219ff1e5240f2613c635ea3379"
target_path: /home/davood/Workspace/01_Work/04-Vertigis-Web/vsw-ui/src/showcase/UiShowcase.tsx
timestamp: 2026-11-27T08-44-47Z
slug: src-showcase-uishowcase-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

### Design Health Score
| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | All states shown (forced hover/focus, loading/empty/error); no "where am I" in a ~14.5k px scroll |
| 2 | Match System / Real World | 4 | Real domain copy (LOT-104, CH 1450–1600, TeamBinder, 12d); id `tags` vs title "Chips and badges" |
| 3 | User Control and Freedom | 2 | No jump / collapse / filter of sections |
| 4 | Consistency and Standards | 2 | Three "selected" looks (yellow fill, host lavender, black border); secondary hover = primary yellow |
| 5 | Error Prevention | 3 | Inline rules steer choices; COMPONENTS.md not linked from the page |
| 6 | Recognition Rather Than Recall | 2 | No import path / prop names next to examples |
| 7 | Flexibility and Efficiency | 1 | No TOC, deep links, search or copy |
| 8 | Aesthetic and Minimalist Design | 3 | Calm grouping; 8 stacked banners up front, 2.6k px of swatches |
| 9 | Error Recovery | 3 | Good ErrorState / InlineMessage copy; one boundary wraps every section |
| 10 | Help and Documentation | 3 | Concise notes, but 12px muted captions |
| **Total** | | **26/40** | Good (65%) — solid spec, weak lookup tool |

### Design Specificity Verdict
Content is product-specific (lots, chainage, TeamBinder, 12d, 360px panel frames); the visual layer is mostly MUI defaults plus host yellow/black, with the host's lavender selection and stock type specimen. Deterministic scan: CLI 0 findings (regex-only coverage); browser overlay 35 findings — 29 low-contrast (success badge #008040 on #e0f0e8 4.3:1 ×14, warning #bf5300 on #f7eae0 4.0:1 ×15), 5 nested-cards, 2 skipped-heading, 1 em-dash advisory, 1 stripes gradient. False positives: disabled-control contrast, checkerboard, specimen headings.

### Priority Issues
1. [P1] Brand yellow overloaded: primary, secondary hover, selected toggle/chip/icon button, active filter, search highlight, banner all #ffc709 → hover/selected look like the primary action. Fix: yellow only for primary + banner; neutral hover tint; distinct selected treatment; lighter highlight. → polish / colorize
2. [P1] Status badge contrast below AA: success 4.3:1, warning 4.0:1 (29 instances, color.ts status fallbacks/subtle tint). Fix: darken text tone or lighten the tint until ≥4.5:1 in both themes. → audit / polish
3. [P1] No navigation in a ~14.5k px showcase; Templates is 11th of 13. Fix: sticky section nav in the bar, task-first order. → layout
4. [P1] Selection language inconsistent: lavender (ListRow, DataTable), border + yellow accent (ItemCard), yellow fill (Chip, ToggleGroup); `interactive.itemHover` purple shown but unused. Fix: one selected + one hover role token used everywhere. → polish
5. [P2] Screen-reader semantics: aria-selected on role-less div (ListRow), no ARIA on selected ItemCard, PanelBanner renders h1 (8 h1 in showcase). Fix: aria-current/aria-pressed on the hit button; heading level prop default h2. → harden

### Persona Red Flags
- Alex (developer): ~16 screens of scroll, no snippet, can't tell yellow "primary" from yellow "selected".
- Sam (keyboard / screen reader): ~280 tab stops, no skip links; selected rows/cards not announced; 8 h1s.
- Dev agent (AI): page has no code or props; infers two different "selected" colours from screenshots and spreads drift.

### Minor Observations
- Disabled primary (#404040 on #808080) reads as an active dark button.
- Primary hover orange #ff721b is an undocumented third accent.
- Red-on-green stacked bar needs a direct label or texture for CVD.
- Tabs are 36px, the only control outside 28/32.
- Type specimen uses "quick brown fox" — only generic copy on the page.
- No import path / prop names under examples; COMPONENTS.md not linked.

### Questions to Consider
- If primary and selected are both yellow, what is the most important thing in a 360px panel?
- Should the showcase be organised by developer task ("I need a list panel") rather than component category?
- Is the host lavender selection intended? If so, why does ItemCard differ?
