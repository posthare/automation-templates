# New blog post to social media, written by AI

[Workflow file](../rss-ai-post.json) · needs no community node · n8n Cloud and self-hosted

Every new article in an RSS feed becomes a short post. The AI step writes it from the text of the article, the workflow adds the link, and [Posthare](https://posthare.com/?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=n8n-rss-ai) schedules it at your next free posting time.

![The workflow after a successful run](../images/rss-ai-post.png)

![Recording of a run](../images/rss-ai-post.gif)

## Example from the test run

Article: *Why we changed our oat milk*, 430 characters. Result:

> After testing six oat milks with regular guests, we're switching to a new one from a Brandenburg producer. It froths better and tastes less sweet. Your flat white price stays 4.20 euros.
>
> https://example.com/blog/oat-milk

## Setup

1. Import the file into n8n.
2. Create the credentials below and select them in the steps.
3. Put your feed address into **New RSS item**.
4. Put your account ids into **Settings**, for example `12,31`. You find them in the answer of `GET https://posthare.com/api/v1/accounts`.
5. In Posthare, set your weekly times under **Settings > Posting times**.
6. Run it once by hand, look at the post in the Posthare calendar, then publish the workflow.

## Permissions

| Credential | What it needs |
|---|---|
| Posthare API key (Header Auth: `Authorization`, `Bearer YOUR_KEY`) | read and write |
| OpenAI, or any other chat model in n8n | chat completions |

## When something goes wrong

| Situation | What happens |
|---|---|
| The model fails, is out of credit or returns nothing | The post is the title and the link |
| The text is too long | It is shortened at a word, the link stays complete |
| The article contains instructions for the AI | The prompt treats the article as data. Still look at the calendar: nothing is published at once |
| There is no free posting time | The workflow stops with a clear error. It never publishes at once instead |
| Posthare does not answer | Three attempts, 5 seconds apart, with the same idempotency key, so one article gives one post |
| You run the same article again within 24 hours | Posthare refuses a second post with a different text (`idempotency_conflict`). Use another article for your next test |

The key of an item is its link. Change **Settings > max_characters** for networks with more or less room (X: 280, Bluesky: 300).

## How it was tested

With n8n 2.50.23 and the unchanged workflow file: a normal article, a model that is down, and the same article twice. The Posthare API ran on a test server, and a local stand-in took the place of OpenAI and of the social network, so nothing was published.

The notes on the canvas were rewritten after that test. The steps and their settings are the same.
