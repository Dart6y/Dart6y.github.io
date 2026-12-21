# AGENTS.md: handoff for dart6y.github.io

Personal portfolio of **Damir Art** (Damir Artykbayev), live at https://dart6y.github.io/ (GitHub Pages, branch `main`, no build step).
Read this whole file before editing. Ask the owner before inventing any fact.

## Who it is for and what it must do

- Visitors: security hiring managers first, then AI security / model evaluation people.
- One action: message him on LinkedIn (https://www.linkedin.com/in/damir-artykbayev-a99159263/).
- Positioning: cyber security person who knows how ML/AI systems work and where they fail; motion design is the creative edge. Headline: "I find where AI and security systems fail."

## The story the page tells (keep this order)

1. **Opening ("edition" layout):** title, short context, side index, current issue = BSides talk "Can Your Wi-Fi See You?" (Dec 2026) shown as an interactive 4x4 radio-tomography grid; past issues = UNFLAT, ZALU, Motion.
2. **The Lobby Boy** (`#lobby-boy`): LinkedIn teaser series before the talk (stolen suitcase, suspect hiding in Novotel London West). Films made with UNFLAT. Teaser video = Drive id `11Qm4Q146NCgae_ccz0AGvgBeDo54-sCN` (27 s).
3. **The talk:** Security BSides London 2026, Rookie Track 1, Novotel London West, 12 Dec 2026, packed room. Quote from his mentor Peter Jones (CISO) LinkedIn post: "Tremendous, high energy first talk."
4. **The evidence** (`#evidence`): Wi-Fi sensing, 6 ESP32, 2x2 m, 16 cells, Random Forest. 99.47% exact-cell on random windows = data leakage. Honest: 98.88% presence, 66.30% exact cell on unseen sessions; 384 tuning runs, weakest cell 19% to 77%. Repo: github.com/Dart6y/lensless-radio-tomography.
5. **Diptych:** 99.47% (struck, red) vs 98.88% (honest).
6. **Motion** (`#motion`): Sentiss ($2,000 AI ad, solo, 7 days), Puppet Show 1 (30K TikTok views, led to Sentiss), Puppet Show 2, Almacom (~20 billboard formats, 6 cities).
7. **Roles** (`#roles`): UNFLAT (~90% of code on release/latest, 290+ commits, 1,174 passing tests; he designed it and directed AI coding agents; fork github.com/Dart6y/no-slop-allowed), ZALU (co-founder; eval tool + frontend; github.com/cprite/zalu), security research (phishing 33.02% missed; compliance-check taxonomy from 27 checker bugs, ongoing).
8. **Record**, then **contact**.

## Design rules (do not drift)

Matrix design system tokens + Taste skill rules.

- Colours: bg `#0b0c14`, surface `#11131d`, lines `#1d2030`/`#2b2f41`, text `#e6e9f0`, muted `#9ca3b4`, dim `#7f879b` (min for small text, 4.5:1), accent green `#2db58a`, failure red `#f2665a`. Red only for failures/leakage, green only for live/OK/links.
- Type: Space Mono (local `fonts/`, OFL) for headings, numbers, UI; system sans for body text (readability). 2px radius everywhere. Spacing 4/8/12/16/24/32.
- Taste rules: no eyebrow labels above headings, no uppercase mono labels, no card trios, no badges, no glow, no neon, no "01/02" numbering unless it is a real sequence, no routine arrows. Plain, short sentences. Headline max 2 lines on desktop.
- No external fonts, analytics or trackers. Videos must stay click-to-load facades (`.player[data-drive]`), nothing loads from Google until play.
- No film quotes, characters or logos from The Matrix: the code rain uses his own findings as glyphs.

## Interactions and easter eggs (keep them working)

- `data-count` numbers count up slowly (2.6 s ease-out) once when 60% visible; reduced motion shows final values. Attributes: `data-prefix`, `data-suffix`, `data-group`.
- Opening grid `#rti`: pointer or arrow keys move the lit "person" cell; `#hint` announces the cell.
- **Terminal** (zsh-style window with title bar, red dot closes, green dot maximises). Open with the fixed `>_ terminal ~` launcher (bottom right), the "Open the terminal" menu link (`data-open-term`), `~`/`` ` ``, or typing `whoami`. Boot banner, typed output, history (↑/↓, saved in localStorage `dart.hist`), Tab completion, Ctrl+L, Esc.
  - Fake filesystem: `~/README.md about.txt contact.txt lobby-boy/{case.txt,suspect.log,evidence.csv} talks/bsides-london-2026.txt projects/{wifi-rti,unflat,zalu,phishing}.md motion/reel.txt .bash_history .suitcase(locked)`. Every file holds only verified facts.
  - Commands: help ls[-la] cd pwd cat tree clear history date uname -a echo man neofetch nmap ping curl flags submit unlock leak sudo rm vim hack exit.
- **Capture the flag: 6 flags** (progress in localStorage `dart.flags`; `flags` shows progress and hints):
  1. `FLAG{you_opened_devtools}`: DevTools console message (submit it).
  2. `FLAG{view_source_is_recon}`: HTML comment at top of `<body>` (submit it).
  3. `FLAG{robots_txt_tells_secrets}`: `/robots.txt` (submit it).
  4. `FLAG{swept_all_16_cells}`: visit all 16 grid cells (auto).
  5. `FLAG{leak_mode_unlocked}`: Konami code (auto; toggles `body.leak`).
  6. `FLAG{case_closed_c2}`: `unlock c2-1050` (cell C2 from `suspect.log`, 10:50 from the talk time and `nmap` port 1050). Footer 🧳 gives the clue.
  - All 6 → message nudging `sudo hire damir` (opens LinkedIn).
- `lobbyBoy()` in the console reopens the case file. Keep new extras tied to his work, keyboard accessible, Esc to close, no focus traps.

## Open tasks for you

1. **Add 2 more works** to the motion section (ask the owner which). Candidates, all public-link on Drive:
   - Commercial (`Commercial works` folder `1Z2EqyHsDYE6jQPdz1tPJ3tJ-neRcUR0u`): Small & Magnum `1d_Ga3tZijFcR82Yc75xFbrWw678Xlxqn`, Tennis Players Club `1fXB8UPFYuWBt5MLxtIsnqIaWLMZTVXe2`, RUDN University Moscow `1Fc02iHEPDVmGHYBjUNTm5f-OOqsrLRnu`, HSE University St Petersburg `141jg_Rx6aLQySJtG0WjscCf3yYw0ULWG` and `1P9jX9Pfhk3VbueIsoRcCgHivu8j4Qn2d`, Sentiss Pharma (older cut) `1T-nVgfSX_a-NBuxXO33CEkpY8JKjX7Oh`.
   - Creative (`Creative works` folder `1eBz9kGAwheo9K8KEj5ukOKeYg4oLcRER`): Bigbigdata `1D3gnoful-AvNAJZNfUmhiwOy6R-lMTnK`, dubai-bloggg `13hEnJtY3m_dQfM4Vc5XwahfsSH2WpCSd`, experimental `1zBEsF4o5ixilCk8QhXcEHZreSenkgopT`, houses `1DL8g5PP1Fn4pqUTt8rRE4yQx-7gNulJW`.
   - Pattern: copy a `<figure>` in `.reel`, set `data-drive`, aspect class (`v916`, `v43`, `v21`, `v34`), a poster in `media/` (webp, about 480 px wide), real alt text and a one-line caption. Poster still: open `https://drive.google.com/thumbnail?id=ID&sz=h900` in a browser and crop a frame. Do not use frames that show identifiable private people.
2. **1080p:** Drive streams at the uploaded file's resolution. Measured sources: Sentiss 1280x634, Puppet Show 2 360x640, Almacom 960x720, Puppet Show 1 HD. For sharper playback the owner must re-upload 1080p exports to Drive (or YouTube/Vimeo) and you swap the `data-drive` ids. The embedded Drive player can also start low; viewers can raise quality in its settings.
3. **Figma:** BSides slides (figma.com/slides/z7KhYrV3dIgcgUxdD1Y36j) and ZALU design system (figma.com/design/DAhODT094pBSlIciYQOg04). Browsers without WebGL cannot open them; ask the owner to export slides as PDF and 3-4 ZALU frames as PNG. Then add a slides strip to the talk section and a design gallery to the ZALU role.
4. **Facts to confirm with the owner before changing:** phishing figure (site says 33.02% missed; CV says detection fell 99.99% to 65.22%); ZALU "about 4x more accurate, 5x faster"; how the Lobby Boy story ended on stage.


## Send a respect (`#respect`), and the next step for Codex

- Visitor enters a name (max 40 chars) and picks one of 6 emoji (🔥 🫡 🛜 🕵️ 🧳 🤝). Terminal: `respect <name>`.
- **Current delivery:** `sendRespect()` opens a prefilled public GitHub issue on `Dart6y/dart6y.github.io` (label `respect`). The owner sees every respect under Issues and gets GitHub notifications. Visitors need a GitHub account; the form says it creates a public issue.
- **TODO (owner wants to see who was interested, with less friction):**
  1. Owner creates a free form inbox (e.g. Formspree or Web3Forms) and gives you the endpoint/access key. Do not create accounts or pick a service without asking.
  2. Change `sendRespect()` to `fetch(POST)` the name, emoji and timestamp to that endpoint; show an inline "Respect sent" confirmation (and a clear error with retry). Keep the GitHub-issue path as fallback.
  3. Update the note under the form to say exactly where the data goes. No other personal data, no tracking.
  4. Optional: a public "respect wall" showing emoji counts only (not names) unless the owner asks otherwise.
### Preferred: Google Form (owner's choice)

The owner wants respects delivered like a Google Form, without visitors needing GitHub.
1. Owner creates a Google Form with two Short answer questions, "Name" and "Emoji", sign-in not required, and sends you the **pre-filled link** (Get pre-filled link, fill "test" in both, Get link).
2. From it take the form ID (`/forms/d/e/<ID>/viewform`) and the two `entry.<number>` field codes.
3. In `sendRespect()`, POST `FormData` with `entry.<name>` and `entry.<emoji>` to `https://docs.google.com/forms/d/e/<ID>/formResponse` using `fetch(url, {method: 'POST', mode: 'no-cors', body})`. The response is opaque, so show "Respect sent ✓" after the request resolves, and an error with a retry button if fetch throws.
4. Submit one real test and confirm it appears in the form's Responses before publishing. If Google blocks it, use Formspree or Web3Forms (owner creates the account).
5. Update the note under the form: "Goes to my private Google Form. Only your name and emoji are stored." Keep the GitHub issue as a fallback link.

- **Analytics (also pending):** the owner may sign up for GoatCounter (free, cookieless). When he gives the site code, add its script, count events (terminal opened, commands, flags captured, respect sent), and change the footer from "No trackers" to an accurate line such as "Counts visits privately: no cookies, no personal data."

## Checking (required before every push)

- Render at 320, 390, 768, 1024, 1440 px: no horizontal scroll, no broken images, tap targets >= 44 px, keyboard path works, reduced motion shows final numbers, terminal opens/closes with Esc.
- Example with Playwright (Python): load `file://.../index.html`, assert `document.documentElement.scrollWidth == viewport width`, no `pageerror`.
- Optional design review: Taste skill `look.mjs` (github.com/Leonxlnx/taste-skill). Its "headline" and "mono-label" flags on `#title` are false alarms caused by the decode animation.

## Publishing

Push to `main`; Pages deploys in about a minute. Commit as the owner:
`git -c user.name="Damir Art" -c user.email="183586641+Dart6y@users.noreply.github.com" commit ...`
Verify the live site afterwards. Never commit secrets, never add tracking.
