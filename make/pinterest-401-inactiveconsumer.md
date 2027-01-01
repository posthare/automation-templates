# Make: Pinterest fails with "401 InactiveConsumer" or "SC424"

Last checked: 2 January 2027.

Since 15 December 2026, scenarios that use the built-in Pinterest modules in Make stop with one of these messages:

- `[401] Token authorization failed: InactiveConsumer` when a Pin is created or the board list is loaded
- `SC424` with `401 Authentication failed` when you reconnect the account

**Your Pinterest account is not the problem.** New and old connections fail in the same way, in several Make regions. Make has confirmed in its community that it is working on it, and on 30 December it had no date for a fix yet: [the thread](https://community.make.com/t/pinterest-integration-stopped-working-across-multiple-accounts-401-inactiveconsumer/122091). Reconnecting again and again does not help.

## Three ways forward

| | Good when | What it costs |
|---|---|---|
| **1. Wait** | A few days without Pins are fine | Nothing. Your scenario stays as it is |
| **2. Use your own Pinterest app in Make** | You want to keep the Pinterest module | Free. You register an app with Pinterest and wait until it is accepted. Make staff explain the steps in the thread above. Check in the [Pinterest documentation](https://developers.pinterest.com/docs/getting-started/set-up-app/) which access level your app needs before Pins are public |
| **3. Replace only the last step with an HTTP request** | You need Pins today, or you post to other networks too | A service that already has access to Pinterest. Below is how it works with ours, which is a paid product |

If Pinterest is the only thing you post to and you can wait for the app review, option 2 is the cheapest.

## Option 3 with Posthare

We make [Posthare](https://posthare.com/?utm_source=github&utm_medium=repository&utm_campaign=posthare_global_launch_2026&utm_content=make-pinterest), so this is our own product: from $24 a month, 7-day trial, a card is required. The API is part of every plan. Your trigger, your sheet and your texts stay in Make. Only the **Pinterest: Create a Pin** module is replaced.

### Once, by hand

1. Create an account and connect Pinterest under **Accounts**.
2. In **Settings > API & MCP**, create a key with **read and write** access.
3. Find the two ids you need:

```bash
curl https://posthare.com/api/v1/accounts -H "Authorization: Bearer YOUR_KEY"
curl https://posthare.com/api/v1/accounts/61/pinterest-boards -H "Authorization: Bearer YOUR_KEY"
```

`61` stands for the `id` of your Pinterest account in the first answer.

### In the scenario: two HTTP modules

Both are **HTTP > Make a request** with method `POST`, a JSON body, and **Parse response** switched on. Add the header `Authorization` with the value `Bearer YOUR_KEY`.

**First module: the picture.** URL `https://posthare.com/api/v1/media/from-url`

```json
{ "url": "https://example.com/soup.jpg" }
```

The address has to open the picture itself, without a login. A Google Drive sharing page does not work. The answer contains `data.id`.

**Second module: the Pin.** URL `https://posthare.com/api/v1/posts`

```json
{
  "content": "Beetroot soup in 30 minutes",
  "account_ids": [61],
  "media_ids": [903],
  "platform_options": {
    "61": {
      "board_id": "1083204953219874",
      "title": "Beetroot soup",
      "link": "https://example.com/soup"
    }
  }
}
```

- `903` is `data.id` from the first module.
- Without a time the Pin is published at once. To schedule it, add `"scheduled_at": "2027-01-10T09:00:00+01:00"`.
- Add the header `Idempotency-Key` with a value that is unique for the row and 16 to 128 characters long, for example `pinterest-2027-row-0042`. If Make runs the same row again within 24 hours, you get the existing post back and no second Pin.
- If your text contains quotation marks or line breaks, build the body with Make's **JSON > Create JSON** module. Otherwise the body becomes invalid.

The answer `202` means accepted, not published. `GET https://posthare.com/api/v1/posts/{id}` shows `done`, the link of the Pin, or the reason why it failed.

### Limits

- One picture, or 2 to 5 pictures as a carousel. No video Pins.
- The text can have up to 800 characters.
- There is no Posthare app inside Make, so you work with the HTTP module.

### When Make has repaired its module

Switch back if you like. Keep a copy of the old scenario, and cancel the plan in **Billing** at any time.

## What we tested

On 2 January 2027, on the live service with a real Pinterest account:

- the account list and the board list
- taking over a picture from an address
- planning a Pin with a board, a title and a link, as above. Sent a second time with the same key, it returned the same post and made no second one

We cancelled this planned Pin, so it was never published. Posthare has published real Pins to this account in the same way before, the last one on 17 November 2026. We used our Claude connector for the test, which runs on the same service as the API. We did not run the steps inside Make itself. If something behaves differently there, write to support@posthare.com and we will correct this page.
