# Content calendar in Google Sheets, with the real result

[Workflow file](../google-sheets-content-calendar.json) · needs no community node · n8n Cloud and self-hosted

Write posts in a sheet, set the status to `ready`, and [Posthare](https://posthare.com/?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=n8n-sheets) schedules them. After the posting time, the workflow reads what really happened and writes it into the same row: the link for every account that worked, the reason for every account that did not.

![The workflow after a successful run](../images/google-sheets-content-calendar.png)

![Recording of a run](../images/google-sheets-content-calendar.gif)

## The sheet

Name the tab `Posts` and use this first row:

`text` · `media_url` · `account_ids` · `local_time` · `timezone` · `status` · `post_id` · `note`

What the test run wrote into the last three columns:

| text | status | note |
|---|---|---|
| Our January menu is here: beetroot soup, lentil stew and warm apple cake. | `partial` | Demo Cafe News (telegram): https://t.me/… <br> Demo Cafe Berlin (telegram): Posthare can no longer post to this Telegram channel. Check that the bot is still an admin … |
| This row has a wrong account id on purpose. | `error` | We could not find that account. |
| Idea for February: a tasting evening with our coffee roaster. | `idea` | (not touched) |

## Status values

| Status | Meaning | Written by |
|---|---|---|
| `ready` | Schedule this row | you |
| `scheduled` | Posthare has the post and waits for the time | workflow |
| `error` | It was not scheduled. The reason is in `note` | workflow |
| `published`, `partial`, `failed` | The final result, with links and reasons in `note` | workflow |
| `cancelled` | Somebody cancelled it in Posthare | workflow |
| anything else | Ignored. Use it for ideas and drafts | you |

## Setup

1. Import the file into n8n.
2. Create the credentials below.
3. Choose your sheet in **all four** Google Sheets steps.
4. Add one row with a time in the future, set it to `ready`, and run the workflow once by hand.
5. Publish the workflow. It runs every 15 minutes.

## Permissions

| Credential | What it needs |
|---|---|
| Posthare API key (Header Auth: `Authorization`, `Bearer YOUR_KEY`) | read and write |
| Google Sheets | read and edit that one sheet. With a service account, share only this sheet with it |

## When something goes wrong

| Situation | What happens |
|---|---|
| Wrong account id, missing text, time in the past, unreadable media | The row gets `error` and the reason. Correct it and set it to `ready` again |
| The media upload fails | The post is not scheduled without its picture. The row gets `error` |
| Google Sheets cannot be reached after the post was scheduled | The row is still `ready`. The next run sends the same key, and Posthare returns the existing post instead of making a second one (for 24 hours) |
| One account fails, another works | `partial`, with one line per account. Press **Retry this account** in Posthare: only the failed account is sent again |

To schedule the same row a second time, change its text or its time.

## How it was tested

With n8n 2.50.23 and the unchanged workflow file, through the real Google Sheets node: two good rows, a wrong account id, a picture that does not exist, a time in the past, and one post that failed on one of two accounts. The Posthare API ran on a test server. Local stand-ins took the place of Google and of the social network, so nothing was published. If something behaves differently with your sheet, write to support@posthare.com.

The notes on the canvas were rewritten after that test. The steps and their settings are the same.
