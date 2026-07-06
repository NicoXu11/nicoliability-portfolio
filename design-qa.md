source visual truth path: user-provided resume, PPT screenshots, certificate image, and processed assets in `public/assets`
implementation screenshot path: `tmp/qa/desktop-home.png`, `tmp/qa/projects.png`, `tmp/qa/work.png`, `tmp/qa/mobile-home.png`, `tmp/qa/mobile-projects.png`, `tmp/qa/modal.png`
viewport: desktop 1440x1000, mobile 390x844
state: homepage, language switch, projects section, work gallery, image modal, mobile menu
full-view comparison evidence: checked generated screenshots against the supplied Amway/health-research visual direction and the agreed public/sanitized display rules
focused region comparison evidence: reviewed hero, project panel, gallery cards, certificate modal, and mobile navigation

**Findings**
- No actionable P0/P1/P2 issues remain.

**Checks**
- Fonts and typography: system sans stack renders Chinese and English cleanly; no negative letter spacing; mobile headings wrap without clipping.
- Spacing and layout rhythm: desktop and mobile sections keep stable margins, project tabs, gallery cards, and modal spacing.
- Colors and visual tokens: green, blue, gold, and neutral palette matches the health research material without becoming a single-hue page.
- Image quality and asset fidelity: public assets, certificate crop, and sanitized blurred previews load correctly; project detail image uses contained fit to avoid cutting deck content.
- Copy and content: bilingual copy matches the confirmed project structure and privacy rules.

**Patches Made During QA**
- Replaced the knowledge graph gallery image that accidentally referenced a data table with a nutrition visual asset.
- Changed project detail images from cropped cover fit to contained display.
- Added favicon to remove browser 404 noise.
- Tightened mobile navigation spacing.

final result: passed
