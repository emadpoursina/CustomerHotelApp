# Changelog

## [Unreleased]
### Added
- Guest services section is back on Home (six placeholder tiles that show "Coming soon").
- Survey asks six 1–5 ratings, a 1–10 recommend question and two optional comments (liked / improve) after the department step.
- `scripts/reimport-survey.py` keeps existing responses, and new response ids no longer reuse ids already in the feedback queue.
### Fixed
- App pages load new CSS and JS right after a deploy (versioned links) instead of old copies cached by Cloudflare.
### Removed
- The single "What would you like to tell us?" comment.
### Changed
- Navigation, Home, Nearby and survey icons are now larger and full colour (Fluent Emoji Flat, MIT, `app/img/icons/`). Small controls keep the line style.
- Production moved from the ArvanCloud VPS to the shared server `5.78.56.150` at `https://kowsarsurvey.emadpoursina.me` (nginx behind Cloudflare). `docs/deployment.md` describes the new host, the first-deploy steps and theme registration.

## [0.3.1] - 2026-12-07
### Changed
- Health demo add-steps button now adds 1,000 steps per tap.
### Added
- Short confetti and a congratulations message when the daily step goal is reached.

## [0.3.0] - 2026-12-07
### Added
- Health tab with a demo step counter (browser storage only; not a phone pedometer). Guest stories stay in the drawer and on Home.

## [0.2.0] - 2026-11-18
### Changed
- Guest feedback is two steps: department, then one optional comment.
- Rating scales and the second comment box are removed from the survey.
- Manager Bale pings and the dashboard no longer depend on stay scores or NPS.
