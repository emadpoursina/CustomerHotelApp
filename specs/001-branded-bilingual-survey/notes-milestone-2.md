Milestone 2 verification notes (no guest comment text recorded)

SURVEY
  survey id: 420001   guest URL: http://hotelsurvey.localhost/index.php/420001
  active=Y, base language en, additional fa, template hotel-classic
  settings verified in DB: anonymized Y, ipaddr N, refurl N, datestamp Y, savetimings N,
  usecookie N, usetokens N, format S, showprogress Y, allowprev Y, showwelcome Y,
  showxquestions N, showgroupinfo X, showqnumcode X, questionindex 0, navigationdelay 0
  questions: Q1OVERALL..Q9IMPROVE in order; types L (Q1-Q7), T (Q8-Q9); mandatory Y for Q1-Q7, N for Q8-Q9
  answer codes: Q1-Q6 1..5, Q5 has no 0 or N/A; Q7 0..10
  css classes: hotel-scale hotel-scale-5 (Q1-Q6), hotel-scale hotel-scale-11 (Q7), hotel-comment (Q8-Q9)
  structure export: limesurvey/survey/hotel-guest-survey.lss (admin route exportstructurexml, structure only)
  responses in the DB: created by the walkthrough runs in this session (test data, see report)

PROGRESS VALUES (T021)
  welcome: progress.currentstep is null (null >= 0 is true in PHP, so the welcome screen is excluded by name)
  Q1: currentstep 0, shows "Question 1 of 9"
  Q9: currentstep 8, shows "Question 9 of 9"
  progress.total = 9

TEST RUNS
  W1/W2/W3 redirect logic: scratch/test-redirect.js against the real custom.js, 9 cases pass
    (fa-IR first -> fa; en first -> none; de only -> none; once per tab session; blocked storage -> none)
  headless Chrome ignores --lang for navigator.languages, so the browser-level redirect was not clicked
  W4 language links: both links present on the welcome screen only (hreflang, aria-current, data-pjax=false)
  W5/W6 (curl walkthrough, both languages): all 9 screens reached; Back absent on Q1, present Q2-Q9;
    Start/Continue/Submit labels correct; thank-you shows check icon, admin end text and both names
  W7/W8: required Q1-Q7 blocked 7/7 in en and fa, with the hotel message; Q8 whitespace-only moves on
  W10/W11: a repeated submit adds 0 rows; a refresh of the thank-you adds 0 rows; a new session starts fresh
  Long comment: 1,250 mixed characters stored in full (identical to input)
  Layout (headless-shell, real viewport): no horizontal overflow at 180 (=360 at 200%), 320, 360, 390, 1280
    touch targets below 48px: 0 on every screen probed
    desktop column 680px
  Placeholder notice: off -> not shown on welcome or Q1; back to on (restored)
  External requests from guest pages: none
  Language control on Q screens and thank-you: none

KNOWN GAPS
  contrast (tokens): text 12.7-13.8, muted 4.7-5.1, error 5.2-5.6, success 5.2 (all AA for text)
    gold accent on surface 2.68 (decorative wordmark is exempt; progress fill and selected border are not text)
    tile border token 1.49 on surface (not an AA text issue; tiles are identified by their number)
  Q8/Q9 help text ("Optional") is hidden by CSS to avoid repeating the Optional marker
  LimeSurvey 404 page does not use the theme (error-page styling not covered)

=== Milestone 2 closing run (T018, T029, T042, T044, T045, T057, T059) ===
Scratch harness: scratch/m2/ (puppeteer-core + axe-core from the npx cache; output in scratch/m2/out/, no guest text stored)

T018 consistency: admin Data integrity page reports no issues (global). Logic file survey 420001 en: no syntax errors, 9 questions. fa: no syntax errors.
T018 preview: welcome in en (LTR, "Start survey") and fa (RTL, "شروع نظرسنجی") via ?newtest=Y&lang=... ; survey active.

Fixes made in this session (theme only):
- views/subviews/header/progress_bar.twig: aria-label on the progressbar (axe aria-progressbar-name).
- views/survey/questions/answer/listradio/answer.twig (new override of core view, copied): radiogroup role moved from the ul to a wrapping div (axe listitem).
- css/errors.css (new): engine error page uses tokens instead of vanilla grey-blue + Arial. Verified live via a session-less POST (400 page).
- scripts/custom.js: redirect ran before the welcome container existed (script loads in head); now waits for DOMContentLoaded. Found by the real-browser W2 test.

W1-W4 / SC-012 (browser, CDP locale + Accept-Language):
  fa-IR -> redirected to ?lang=fa, lang fa, dir rtl (PASS)
  en-US, de-DE, fr-FR -> English, no redirect (3 of 3 PASS)
  W4 switch on welcome en<->fa: text and dir change, responses added 0 (PASS)

Walkthrough matrix (scratch/m2/out/regress-summary.jsonl):
  320/360/390/1280 x en/fa: full run, W7 blocked Continue on Q1-Q7 (7/7 stay, role=alert, icon), W8 whitespace-only Q8 moves on, Back keeps answer, Submit label on Q9, names in both languages on thank-you, scrollWidth ok, targets >= 48px, axe: only .hotel-wordmark color-contrast (decorative exemption, SC-007)
  timing (no instrumentation): en 360 8.1s, fa 360 7.9s, en 390 7.8s, fa 390 7.9s (automated lower bound, not a human test)
  200% zoom (180 css px) en/fa: no horizontal scroll, axe same as above
  Fast 4G preset: each screen transition 0.65-0.85s; welcome full load 2.9s; no third-party requests (only data: image)
  double Submit: +1 completed row; refresh and browser Back add 0 (en and fa)
  1,200 mixed chars into Q8: stored length 1200, SHA-256 identical to the sent text (hash only)
  fonts/ blocked (51 failed requests): layout holds, fa heading and step text readable with fallbacks
  placeholdernotice off (hotel-classic options, id 12): notice absent on 11/11 screens; restored on: 11/11 on

Not done:
  LimeSurvey 404 for an unknown survey id uses the core default template fruity_twentythree (layout_errors.twig), chosen before any theme applies. Not changed.
  Engine error messages are core English strings; fa error page shows English text (core translation).
  Admin name "Your Name" shows in the error contact line (survey admin name setting, operator content).
  listradio override: copied from core view (maintenance note: re-check on LimeSurvey upgrade).
  Watch item: the required message stays until the next Continue (server-rendered). Spec US2-AS2 wording is met (cleared on the next screen), tasks.md T033 wording "clears after answering" is stricter and not met by core.

Responses in survey 420001 after this run: total 64, completed 52, partial 12. startlanguage en 38, fa 26. No ip/referrer/token columns present.

T060 (error view override): views/layout_errors.twig (new, theme-level) + error.* keys in i18n.twig. Verified live via session-less POST with valid CSRF: fa -> lang=fa dir=rtl, Persian title/message/contact/page title; en -> English. Unknown lang falls back to en (single block); both-language branch (languagecode neither fa nor en) not reachable live.
Accepted limitation: 404 for an unknown survey id uses core default template fruity_twentythree; not overridden.
