# AI writes the draft, a person approves it

[Workflow file](../ai-draft-with-approval.json) · needs no community node · n8n Cloud and self-hosted

You enter a topic. An AI agent reads your five latest posts for the tone and writes a draft. You edit it, choose the accounts, and approve or reject. Only then does [Posthare](https://posthare.com/?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=n8n-approval) get the post.

![The workflow after an approved post](../images/ai-draft-with-approval.png)

![Recording: topic, draft, edit, approval](../images/ai-draft-with-approval.gif)

## Why the approval step is there

In one test the topic was *From Monday our cinnamon rolls are vegan too.* The draft began with *Monday is here!*, on a Friday. Everything else was right. A person sees that in two seconds.

The agent has one tool, and that tool only reads. The step that writes to Posthare comes after the approval page and uses the text from that page, not the text from the model.

![The approval page](../images/ai-draft-with-approval-review.png)

## Setup

1. Import the file into n8n.
2. Create the credentials below. Select the Posthare key in all four places: **Your accounts**, **Latest posts**, **Next free time** and **Schedule the post**.
3. In Posthare, set your weekly times under **Settings > Posting times**.
4. Publish the workflow and open the address shown in **New post form**.

## Permissions

| Credential | What it needs |
|---|---|
| Posthare API key (Header Auth: `Authorization`, `Bearer YOUR_KEY`) | read and write |
| OpenAI, or any other chat model in n8n that supports tools | chat completions |
| Basic Auth | a user and a long password for the form. Keep this on: without it, anyone who finds the address can post to your accounts |

## When something goes wrong

| Situation | What happens |
|---|---|
| The model fails | The approval page opens with an empty text, and you write it yourself |
| You choose **Reject** | The workflow ends. Nothing was sent to Posthare |
| Posthare refuses the post, for example because the text is too long for a network | The last page shows the reason |
| There is no free posting time | The last page says so |

## Change it

- **Approval by chat or e-mail:** replace **Review the draft** with the *Send and Wait for Response* operation of the Slack, Telegram or Gmail node.
- **A fixed time:** replace **Next free time** and send `scheduled_local` and `scheduled_timezone` instead of `scheduled_at`.
- **Save as a draft, decide later:** send `content` and `account_ids` to `POST https://posthare.com/api/v1/drafts` instead of `/posts`.

## How it was tested

With n8n 2.50.23 and the unchanged workflow file: approve, reject, a model that is down, a text that is too long, no free posting time, and a visit without the password. The Posthare API ran on a test server, and a local stand-in took the place of OpenAI and of the social network, so nothing was published. Later only the notes on the canvas were rewritten; the steps and their connections are the same.
