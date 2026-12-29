# Posthare automation templates

Ready workflows that schedule social media posts with [Posthare](https://posthare.com/?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=automation-templates) on 15 networks.

| Template | What it does | Publishes at once? |
|---|---|---|
| [`n8n/rss-to-next-free-slot.json`](n8n/rss-to-next-free-slot.json) | Schedules each new blog post at your next free posting time | No |
| [`n8n/google-sheets-content-calendar.json`](n8n/google-sheets-content-calendar.json) | Schedules rows of a Google Sheet and writes the result back | No |
| [`n8n/failed-post-alert.json`](n8n/failed-post-alert.json) | Sends a Telegram message when a post fails, with the reason per account | It only reads |
| [`github-actions/announce-release.yml`](github-actions/announce-release.yml) | Schedules a post one hour after you publish a GitHub release | No |

## Setup

1. Create a [Posthare account](https://posthare.com/signup) and connect your social accounts. The API is part of every plan, including the 7-day trial (a card is required).
2. In **Settings > API & MCP**, create a key. The failed post alert needs **read** access, the others **read and write**.
3. Find your account ids in the answer of `GET https://posthare.com/api/v1/accounts`, or run [this example](https://github.com/posthare/api-examples/blob/main/javascript/accounts.mjs).

### n8n

1. Create a workflow and choose **Import from file** in the menu.
2. Create a credential of the type **Header Auth**: name `Authorization`, value `Bearer YOUR_KEY`. Select it in every Posthare step.
3. Follow the note inside the workflow, run it once by hand, then activate it.

These templates use only built-in n8n nodes, so they work on n8n Cloud and on your own server. For your own workflows there is also a [Posthare node](https://github.com/posthare/n8n-nodes-posthare).

### GitHub Actions

Copy the file to `.github/workflows/` in your repository. Add the secret `POSTHARE_API_KEY` and the variable `POSTHARE_ACCOUNT_IDS` under **Settings > Secrets and variables > Actions**.

## Good to know

- Everything is scheduled, not published at once. You can edit or cancel each post in the Posthare calendar.
- YouTube, TikTok and Pinterest need extra options per account (`platform_options`). See the [documentation](https://posthare.com/developers).
- Templates never contain a key. Keep yours in the n8n credential or in GitHub secrets.

Questions: support@posthare.com. Released under the [MIT licence](LICENSE).
