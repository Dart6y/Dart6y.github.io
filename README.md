# Damir Art: portfolio

Live at **https://dart6y.github.io/**

Cyber security × AI systems × motion design. The site tells one connected story: the Lobby Boy teaser films made with my AI video harness (UNFLAT), my Security BSides London 2026 talk "Can Your Wi-Fi See You?", and the Wi-Fi sensing research behind it. It also covers motion work, ZALU and security research.

## How it's built

- One static `index.html`, no build step, no trackers or analytics.
- Layout direction from the Taste skill ("edition"), visual tokens from the Matrix design system: `#0B0C14` background, `#2DB58A` accent, Space Mono, 2px corners.
- Space Mono is served locally from `fonts/` (SIL Open Font License, see `fonts/OFL.txt`).
- Videos stay on Google Drive and load only when a visitor presses play.
- Checked at 320, 390, 768, 1024 and 1440px, keyboard navigation and reduced motion.

## Updating

Edit `index.html` and push to `main`. GitHub Pages publishes automatically.
