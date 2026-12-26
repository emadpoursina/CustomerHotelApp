# Deployment (production VPS)

Live demo deployment of the hotel survey. For requirements see `hotelSurveyDemoPRD.md`; for open product decisions see `docs/decisions.md`.

Moved on 2026-11-29 from the ArvanCloud VPS (`85.198.52.136`, no longer available) to the shared server that already runs the employee-rating and restaurant demos.

## Host

| Item | Value |
|---|---|
| Server | Shared VPS `5.78.56.150` (hostname `ubuntu-2gb-hil-1`), also runs `/opt/kowsar` and `/opt/kowsar-restaurant` |
| SSH | `ssh root@5.78.56.150` (key login) |
| Public URL | `https://kowsarsurvey.emadpoursina.me` (guest survey: `/index.php/420001`, demo app: `/app/index.html`, admin: `/index.php/admin`) |
| Project path | `/opt/hotel-survey` |
| Local port | LimeSurvey on `127.0.0.1:8090` (`SURVEY_PORT`). The other apps use `127.0.0.1:3010` and `127.0.0.1:3011` |

DNS for `kowsarsurvey.emadpoursina.me` is proxied by Cloudflare. TLS between Cloudflare and the server uses a self-signed origin certificate, the same pattern as the other two sites, so the Cloudflare zone must stay on **Full** (not Full strict) SSL mode.

The server is shared: do not stop, prune or remove anything outside `/opt/hotel-survey`, the `hotel-survey-*` containers and volumes, and the survey's own nginx site and certificate.

## Runtime layout

```
Cloudflare  ->  nginx (host, :80/:443)  ->  127.0.0.1:8090
                                              |
                                              +-- Docker: limesurvey  (hotel-survey/limesurvey:6-apache,
                                              |             built from docker/limesurvey/Dockerfile)
                                              +-- Docker: db          (mariadb:11, internal network only)
```

- nginx site: `/etc/nginx/sites-available/kowsarsurvey.emadpoursina.me` (symlinked in `sites-enabled`). It is a copy of the `kowsar.emadpoursina.me` site with the port changed, and uses the shared `$kowsar_client_ip` map (`/etc/nginx/conf.d/kowsar-client-ip.conf`) to pass the real client IP from `CF-Connecting-IP`.
- Origin certificate: `/etc/ssl/certs/kowsarsurvey.emadpoursina.me.crt` and `/etc/ssl/private/kowsarsurvey.emadpoursina.me.key` (self-signed, valid until 2029-11).
- `docker-compose.yml` publishes LimeSurvey on **127.0.0.1 only**.
- The LimeSurvey image is built locally to enable the JSON-RPC endpoint (`RPCInterface`), which `scripts/sync-survey-text.py` and `scripts/reimport-survey.py` need. See `docker/limesurvey/Dockerfile`.
- The child theme is mounted from `limesurvey/themes/hotel-classic`; the demo app from `app/`.

## Deploying

```bash
make deploy                       # asks you to type "deploy"
DEPLOY_ASSUME_YES=1 make deploy   # non-interactive
```

`scripts/deploy.sh` validates the scaffold, rsyncs the project (never `.env`, `backups/`, `scratch/`, or the generated `app/data/dashboard.json`), rebuilds and restarts the stack, pushes survey titles and texts, and checks that the guest survey renders the `hotel-classic` theme.

`.env` on the operator machine needs:

```
DEPLOY_HOST=root@5.78.56.150
DEPLOY_PATH=/opt/hotel-survey
DEPLOY_PORT=22
```

`make deploy` does not pass arguments through; use `DEPLOY_ASSUME_YES=1` (or `./scripts/deploy.sh --yes`) to skip the prompt. Piping into the script is unreliable because the validation step reads stdin.

Cloudflare caches `.css` and `.js` for four hours. `scripts/stamp-assets.py` (run by the deploy) adds a content version to those links in `app/*.html`, so a changed file is fetched at once. Commit the stamped pages.

### First deploy to a new server

The deploy preflight refuses to run unless `DEPLOY_PATH` already holds `.env` and `docker-compose.yml`. On a fresh server:

1. Create `DEPLOY_PATH` and put the server `.env` there (mode `600`), with `PUBLIC_URL` set to the public URL.
2. Rsync the project once with the same excludes as `scripts/deploy.sh`, then `docker compose up -d --build` on the server.
3. Restore a database backup or rebuild the survey (sections below).
4. Add the nginx site and origin certificate for the domain.
5. Run `make deploy`.

## Services

The old host ran two systemd units that are **not installed on this server yet**:

| Unit | Purpose |
|---|---|
| `hotel-dashboard.service` | Rebuilds `app/data/dashboard.json` every 30 s (aggregates only) |
| `hotel-backup.timer` | Nightly database backup at 02:15 UTC, 14-day retention (`scripts/backup-db.sh`) |

Until they are installed, the dashboard shows the data from the last manual build and there are no automatic backups. The server has no swap and little free memory; check it before adding more services.

## Secrets

Production secrets live in `/opt/hotel-survey/.env` (mode `600`, never committed). It was created from the operator's local `.env` with `PUBLIC_URL=https://kowsarsurvey.emadpoursina.me`.

```bash
ssh root@5.78.56.150 'grep -E "^(LS_ADMIN_USER|PUBLIC_URL)=" /opt/hotel-survey/.env'
```

The LimeSurvey admin password is `LS_ADMIN_PASSWORD` from that file. After restoring a database whose admin password differs, set it again (deploy needs it for the JSON-RPC login):

```bash
ssh root@5.78.56.150 'cd /opt/hotel-survey && set -a && . ./.env && set +a && \
  docker compose exec -T limesurvey php application/commands/console.php resetpassword "$LS_ADMIN_USER" "$LS_ADMIN_PASSWORD"'
```

## Backups and restore

The data on this server was restored on 2026-11-29 from the local backup `backups/prod-before-theme-20261106-114444.sql.gz` (3 responses). Data submitted on the old host after 2026-11-06 was not recovered. That snapshot predates the department step (QDEPT), so the live survey is the older two-question version until survey 420001 is re-imported (`scripts/reimport-survey.py` keeps its responses).

Manual backup on the server: `./scripts/backup-db.sh` (writes `backups/<db>-<timestamp>.sql.gz`). Copy backups off the server; it is the only copy otherwise.

Restore into the running database:

```bash
gunzip -c backups/<file>.sql.gz | ssh root@5.78.56.150 'cd /opt/hotel-survey && set -a && . ./.env && set +a && \
  docker compose exec -T db mariadb -uroot -p"$DB_ROOT_PASSWORD" hotel_survey'
```

To test a backup without touching live data, load it into a scratch database (`hotel_survey_restore`) instead and drop it afterwards.

## Rebuilding the survey on an empty database

The database volume starts empty. To put survey **420001** back from the repo `.lss` (this adds **QDEPT** and the four department cards; existing 420001 responses are kept, matched by question code; back up first):

```bash
ssh root@5.78.56.150
cd /opt/hotel-survey && set -a && . ./.env && set +a
python3 scripts/reimport-survey.py --yes
python3 scripts/sync-survey-text.py
python3 scripts/seed-stories.py --base-url http://127.0.0.1:8090
```

If the cards are missing but the survey exists, `python3 scripts/reimport-survey.py --answers-only` is enough.

## Theme registration (hotel-classic)

The theme files are mounted, but LimeSurvey only uses a theme that is registered in its database. If the deploy theme check fails, or the guest page is blank or unstyled, install it in the admin UI: **Configuration → Themes → hotel-classic → Install**, then apply it to survey 420001 (Survey → Settings → General → Theme). The `installtheme` console command does not exist in LimeSurvey 6.17.

On 2026-11-29 the theme was registered directly in the database instead, because the restored backup predated it:

- a `lime_templates` row for `hotel-classic` (extends `vanilla`, API 3.0);
- a global `lime_template_configuration` row (`sid` and `gsid` NULL) whose `files_css`, `files_js` and `options` match `limesurvey/themes/hotel-classic/config.xml`. A row copied from `vanilla` without those values leaves the theme's CSS unloaded and the page renders blank;
- `lime_surveys.template` and the survey's `lime_template_configuration` row for sid 420001 set to `hotel-classic`.

After any theme change, clear the cache: `docker compose exec -T limesurvey sh -c 'rm -rf /var/www/html/tmp/runtime/cache/* /var/www/html/tmp/runtime/twig_cache/*'`.

LimeSurvey also serves a published copy of the theme's CSS and scripts from `tmp/assets/`, and `make deploy` does not refresh it. After a change to the theme's `css/` or `scripts/`, remove that copy (it is generated again on the next page view):

```bash
docker compose exec -T limesurvey sh -c 'for f in /var/www/html/tmp/assets/*/css/shell.css; do [ -f "$f" ] && rm -rf "${f%/css/shell.css}"; done'
```
