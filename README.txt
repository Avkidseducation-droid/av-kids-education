AV KIDS EDUCATION — CONNECTED MASTER + PUBLIC v11

WHAT IS NEW
- Master and Public now use the same server-side configuration API.
- Master saves changes to Cloudflare KV.
- Public pages read the latest configuration on every load.
- ISL, Voice, Ads visibility, Appearance, branding, welcome message, featured video URL, worksheet URL and featured lesson are centrally controlled.
- Master token is required for saving.
- No localStorage-only fake connection.

IMPORTANT
This is a real connected structure, but Cloudflare setup is required once:
1. Deploy the project with Cloudflare Pages Functions support.
2. Create a Cloudflare KV namespace.
3. Bind the namespace to the function as AV_CONFIG.
4. Create a secret named ADMIN_TOKEN.
5. Use that same token in /master.html.

DO NOT put the real ADMIN_TOKEN in HTML, JavaScript, or the public repo.

PAGES ROUTES
/                 Public home
/learn.html       A-Z lessons
/numbers.html     Numbers 1-100
/games.html       Games
/worksheets.html  Worksheets
/accessible.html  Accessible kids
/master.html      Owner panel
/api/config       Connected configuration API

HOW IT WORKS
Master -> PUT /api/config -> Cloudflare KV -> GET /api/config -> Public site.
Therefore a Master change does NOT require redeploying the website. Refresh the public site to see the new setting.

VIDEO
The master panel accepts a URL to a video file you own or are licensed to use. It does not upload video bytes to KV.

SECURITY
The public GET endpoint exposes only public configuration. The PUT endpoint requires Authorization: Bearer ADMIN_TOKEN.
For stronger production security, add Cloudflare Access in front of /master.html and /api/config.
