# Pace Flow

https://pace.xiaoo.me/

Astro static website. Use Node 24 and run `npm ci`, then `npm run dev`.
Run `npm run check` and `npm run build` before publishing. Preview dist with `npm run preview`.

English uses the root URL. Simplified and Traditional Chinese use /zh-CN/ and /zh-TW/. Japanese uses /ja/.
Edit src/content.ts for localized copy and description.md for the original Chinese guide.
Images in public/pace are exports of the v3 store screenshots and pine campaign.
The main branch deployment publishes dist/ to Caddy.

## Deployment

Pull requests run checks and a production build. Updates to main deploy the build through
the restricted PACE_SITE_DEPLOY_KEY. The server installs deploy/publish.py as
/usr/local/bin/pace-publish. It switches the current symlink, checks the 16 HTML
responses through Caddy and restores the previous build if a check fails.

Caddy imports /etc/caddy/sites.d/*.caddy. The Pace configuration in deploy/pace.caddy
is loopback only while website registration is pending. Server configuration changes
are separate from static content releases. Set PUBLIC_WEBSITE_ICP in repository
variables to the approved website registration number before public launch.

GitHub Pages builds with PACE_PAGES=1 and publishes pages-dist/ to the pace/ directory of scooorpion.github.io using PACE_PAGES_KEY. The deploy key is restricted to the public site repository.
