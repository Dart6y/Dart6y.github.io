# AGENTS.md: handoff for dart6y.github.io

Personal portfolio of **Damir Art** (Damir Artykbayev), live at https://dart6y.github.io/ (GitHub Pages, branch `main`, no build step).
Read this whole file before editing. Ask the owner before inventing any fact.

## Who it is for and what it must do

- Visitors: security hiring managers first, then AI security / model evaluation people.
- One action: message him on LinkedIn (https://www.linkedin.com/in/damir-artykbayev-a99159263/).
- Positioning: cyber security person who knows how ML/AI systems work and where they fail; motion design is the creative edge. Headline: "I find where AI and security systems fail."

## The story the page tells (keep this order)

1. **Opening:** title, short context, the original zsh-style terminal, and the 4×4 Wi-Fi sensing simulation paired with the binary eye. Tap a command to run it in that terminal, or type `open <section>` at its prompt to reveal a chapter. `open story` or “Read the full story” opens everything in the order below. Direct links such as `#talk` and `#unflat` still work. With JavaScript off, all chapters are readable in document order.
2. **The Lobby Boy** (`#lobby-boy`): LinkedIn teaser series before the talk (stolen suitcase, suspect hiding in Novotel London West). Films made with UNFLAT. Teaser video = Drive id `11Qm4Q146NCgae_ccz0AGvgBeDo54-sCN` (27 s). Link the teaser to the UNFLAT card and the talk.
3. **The talk** (`#talk`): Security BSides London 2026, Rookie Track 1, Novotel London West, 12 Dec 2026, packed room. Damir played a recording of the sensing experiment and revealed at the end that the Lobby Boy had been under the table. Source: the Descript project “BSides London 2026 — Can Your Wi-Fi See You?”, experiment starting about 05:06 and reveal at 09:37 in the sped-up composition. Quote from his mentor Peter Jones (CISO) LinkedIn post: "Tremendous, high energy first talk."
4. **The evidence** (`#evidence`): Wi-Fi sensing, 6 ESP32, 2x2 m, 16 cells, Random Forest. 99.47% exact-cell on random windows = data leakage. Honest: 98.88% presence, 66.30% exact cell on unseen sessions; 384 tuning runs, weakest cell 19% to 77%. Repo: github.com/Dart6y/lensless-radio-tomography.
5. **Diptych:** compare 99.47% (struck, red) and 66.30% (honest) for the same exact-cell task. Report 98.88% presence detection separately.
6. **Motion** (`#motion`): Sentiss ($2,000 AI ad, solo, 7 days), Puppet Show 1 (30K TikTok views, led to Sentiss), Puppet Show 2, Almacom (~20 billboard formats, 6 cities).
7. **Roles** (`#roles`): UNFLAT (~90% of code on release/latest, 290+ commits, 1,174 passing tests; he designed it and directed AI coding agents; fork github.com/Dart6y/no-slop-allowed), ZALU (co-founder; eval tool + frontend; github.com/cprite/zalu), security research (phishing 33.02% missed; compliance-check taxonomy from 27 checker bugs, ongoing).
8. **Record**, then **contact** as the primary action. **Send a respect** follows as an optional response.

The narrative uses [GOV.UK’s clear content structure guidance](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/clear-structure/) for descriptive headings and [Nielsen Norman Group’s progressive disclosure guidance](https://www.nngroup.com/articles/progressive-disclosure/) for chapter commands and the full-story view.

## Design rules (do not drift)

Matrix design system tokens + Taste skill rules.

- Colours: bg `#0b0c14`, surface `#11131d`, lines `#1d2030`/`#2b2f41`, text `#e6e9f0`, muted `#9ca3b4`, dim `#7f879b` (min for small text, 4.5:1), accent green `#2db58a`, failure red `#f2665a`. Red only for failures/leakage, green only for live/OK/links.
- Type: Space Mono (local `fonts/`, OFL) for headings, numbers, UI; system sans for body text (readability). 2px radius everywhere. Spacing 4/8/12/16/24/32.
- Taste rules: no eyebrow labels above headings, no uppercase mono labels, no card trios, no badges, no glow, no neon, no "01/02" numbering unless it is a real sequence, no routine arrows. Plain, short sentences. Headline max 2 lines on desktop.
- Review published references before new design work. Record which references informed the finished design.
- No external fonts, analytics or trackers. Videos must stay click-to-load facades (`.player[data-drive]`), nothing loads from Google until play.
- No film quotes, characters or logos from The Matrix: the code rain uses his own findings as glyphs.

## Interactions and easter eggs (keep them working)

- `data-count` numbers count up slowly (2.6 s ease-out) once when 60% visible; reduced motion shows final values. Attributes: `data-prefix`, `data-suffix`, `data-group`.
- Opening grid `#rti`: tap, pointer movement, or arrow keys move the simulated location. `#hint` announces the cell and `#signalStatus` reports signal strength. The eye in the opening follows the selected cell. The practice signal locks at B3 and triggers a brief digit scramble. It is separate from the six flags and from the talk’s suitcase clues.
- The decorative binary eye (`binary-eye.js`) draws the eyelids, iris, and pupil using only 0 and 1 at 60% green opacity. The eye follows the paragraphs marked `data-eye` on scroll. Every 1.5 seconds a different group of digits rapidly switches between 0 and 1 for six 55 ms steps, then locks into its new pattern. The eye dims behind text and ignores pointer and keyboard input. The footer control pauses the eye, and reduced motion keeps it still. Visual reference: [lgbeard’s ASCII eye](https://asciiart.website/art/3242). Motion references: [W3C animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) and [pause, stop, hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
  - The eyelids close and reopen over 240 ms. Blinks start after 3, 6, 2, 4, 1, and 6 seconds in that order, then the interval sequence repeats. Pausing, reduced motion, and a hidden tab suspend the blink timer.
- **Terminal** (zsh-style window with title bar, red dot closes, green dot maximises). The same shell starts docked at `#terminalDock` and can float above any chapter with the fixed `>_ terminal ~` launcher, `~`/`` ` ``, or `whoami`. Closing the floating shell returns it to the opening without resetting its output, current directory, or history. Closing the dock shows a restore button. Boot banner, typed output, history (↑/↓, saved in localStorage `dart.hist`), Tab completion, Ctrl+L, Esc.
  - Fake filesystem: `~/README.md about.txt contact.txt lobby-boy/{case.txt,suspect.log,evidence.csv} talks/bsides-london-2026.txt projects/{wifi-rti,unflat,zalu,phishing}.md motion/reel.txt .bash_history .suitcase(locked)`. Every file holds only verified facts.
  - Commands: help open ls[-la] cd pwd cat tree clear history date uname -a echo man neofetch nmap ping curl flags submit unlock leak sudo rm vim hack exit.
  - Suggested commands: `sudo hire damir`, `flags` (progress and clues), `leak` (toggles leak mode), and `cat ~/lobby-boy/case.txt` (opens the case file). Keep the destination of `sudo hire damir` a surprise in its button label and terminal output. Selecting a suggestion fills the prompt. Enter runs it. Shift+Tab from the prompt moves to the suggestions, while Tab still completes typed commands.
  - The suggestions use native buttons and move focus to the prompt after activation, following the [W3C button keyboard guidance](https://www.w3.org/WAI/ARIA/apg/patterns/button/#keyboard-interaction).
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
4. **Facts to confirm with the owner before changing:** phishing figure (site says 33.02% missed; CV says detection fell 99.99% to 65.22%); ZALU "about 4x more accurate, 5x faster".


## Send a respect (`#respect`)

- Visitor enters a name (max 40 chars) and chooses Rock, Hacker, Sad, or Key. An optional message (max 200 chars) replaces the reaction when it contains text. The reactions have visible labels and local, transparent WebP art in `media/respect-*.webp`. Terminal: `respect <name>`.
- The owner supplied five visual references: a sunglasses emoji making the horns gesture and a gray boulder for Rock, an Anonymous mask for Hacker, a downcast yellow face with drooping gloves for Sad, and an ornate skeleton key for Key.
- `sendRespect()` posts only the name (`entry.696754475`) and either the reaction or the message (both use the existing `entry.1841789858` text field in the owner's Google Form). Both the page form and terminal stay on the portfolio. The terminal uses 🫡.
- The Google request uses `no-cors` and omits browser credentials. An opaque response resolves to “Respect sent ✓”. A network failure shows an inline error and a Retry button. For endpoint changes, submit one real test and verify it in the owner's Responses before publishing.
- The explicit fallback link opens a prefilled public GitHub issue with the `respect` label. The visitor decides whether to submit it on GitHub.

- **Analytics (also pending):** the owner may sign up for GoatCounter (free, cookieless). When he gives the site code, add its script, count events (terminal opened, commands, flags captured, respect sent), and change the footer from "No trackers" to an accurate line such as "Counts visits privately: no cookies, no personal data."

## Checking (required before every push)

- Render at 320, 390, 768, 1024, 1440 px: no horizontal scroll, no broken images, tap targets >= 44 px, keyboard path works, reduced motion shows final numbers, terminal opens/closes with Esc.
- Example with Playwright (Python): load `file://.../index.html`, assert `document.documentElement.scrollWidth == viewport width`, no `pageerror`.
- Optional design review: Taste skill `look.mjs` (github.com/Leonxlnx/taste-skill). Its "headline" and "mono-label" flags on `#title` are false alarms caused by the decode animation.

## Publishing

Push to `main`; Pages deploys in about a minute. Commit as the owner:
`git -c user.name="Damir Art" -c user.email="183586641+Dart6y@users.noreply.github.com" commit ...`
Verify the live site afterwards. Never commit secrets, never add tracking.
