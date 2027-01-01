# Posthare automation templates

Ready workflows that schedule social media posts with [Posthare](https://posthare.com/?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=automation-templates) on 15 networks.

| Template | What it does | Publishes at once? |
|---|---|---|
| [New blog post, written by AI](n8n/docs/rss-ai-post.md) | RSS feed > AI text > your next free posting time | No |
| [Content calendar in Google Sheets](n8n/docs/google-sheets-content-calendar.md) | Sheet > schedule > writes the real result back, per account | No |
| [AI draft with human approval](n8n/docs/ai-draft-with-approval.md) | Topic > AI agent > you edit and approve > schedule | No |
| [`rss-to-next-free-slot.json`](n8n/rss-to-next-free-slot.json) | The same as the first one, without AI: title and link | No |
| [`failed-post-alert.json`](n8n/failed-post-alert.json) | Sends a Telegram message when a post fails, with the reason per account | It only reads |
| [Make: Pinterest 401 InactiveConsumer](make/pinterest-401-inactiveconsumer.md) | Three ways to get Pins out while Make's Pinterest module is down, one of them free | Your choice |
| [`announce-release.yml`](github-actions/announce-release.yml) | GitHub Action: schedules a post one hour after you publish a release | No |

The story behind them, and what we broke on purpose: [How to automate social media posting with n8n and Posthare](https://posthare.com/blog/automate-social-media-posting-with-n8n?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=automation-templates).

The first three have their own page with pictures, a recording, permissions and a list of what happens when something fails.

![AI draft with human approval: topic, draft, edit, approve](n8n/images/ai-draft-with-approval.gif)

[Watch it as a video (24 seconds)](https://youtu.be/L-cA84fitto)

## Setup

1. Create a [Posthare account](https://posthare.com/signup) and connect your social accounts. The API is part of every plan, including the 7-day trial (a card is required).
2. In **Settings > API & MCP**, create a key. The failed post alert needs **read** access, the others **read and write**.
3. Find your account ids in the answer of `GET https://posthare.com/api/v1/accounts`, or run [this example](https://github.com/posthare/api-examples/blob/main/javascript/accounts.mjs).

### n8n

1. Create a workflow and choose **Import from file** in the menu.
2. Create a credential of the type **Header Auth**: name `Authorization`, value `Bearer YOUR_KEY`. Select it in every Posthare step.
3. Follow the note inside the workflow, run it once by hand, then activate it.

These templates use only built-in n8n nodes, so they work on n8n Cloud and on your own server. For your own workflows there is also a [Posthare node](https://www.npmjs.com/package/@posthare/n8n-nodes-posthare) for self-hosted n8n.

### GitHub Actions

Copy the file to `.github/workflows/` in your repository. Add the secret `POSTHARE_API_KEY` and the variable `POSTHARE_ACCOUNT_IDS` under **Settings > Secrets and variables > Actions**.

## Good to know

- Everything is scheduled, not published at once. You can edit or cancel each post in the Posthare calendar.
- YouTube, TikTok and Pinterest need extra options per account (`platform_options`). See the [documentation](https://posthare.com/developers).
- Templates never contain a key. Keep yours in the n8n credential or in GitHub secrets.

Questions: support@posthare.com. Released under the [MIT licence](LICENSE).
