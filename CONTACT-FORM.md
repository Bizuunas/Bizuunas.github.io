# Contact form

The form on the home page posts to **FormSubmit** and arrives at
**kbizevicius@gmail.com**. There is no backend and no database — FormSubmit
receives the POST and emails it on.

Configured in `src/data/site.js`:

```js
formAction: 'https://formsubmit.co/2d623b0861b4357cfa792243eaea4605',
```

That string is FormSubmit's alias for kbizevicius@gmail.com. It behaves exactly
like the address but keeps it out of the form markup. It is meant to be public —
it sits in the HTML of every page — so it is not a secret, but it is the only
thing identifying where the form delivers. If it is ever abused, request a new
one from FormSubmit and change this single line.

## Activate it before relying on it — this is required

FormSubmit ignores every submission until the address is confirmed. Until you do
this, messages are silently discarded and nobody is told.

1. Open https://bizuunas.github.io/#contact
2. Fill the form in and send it.
3. FormSubmit emails kbizevicius@gmail.com asking to confirm. **Check spam** — it
   often lands there.
4. Click the activation link in that email.
5. Send one more test message and confirm it arrives.

Do this once. It does not need repeating unless the address changes.

## What each hidden field does

| Field | Purpose |
|---|---|
| `_subject` | Subject line of the email you receive |
| `_template` | `table` formats the message as a readable table |
| `_next` | Where the visitor lands after sending — `/aciu/` or `/en/thank-you/` |
| `_honey` | Honeypot. Invisible to people; bots fill it and are discarded |

The `_next` URLs are absolute and built from `site` in `astro.config.mjs`. If the
domain ever changes, they follow automatically.

## Known behaviour

**A captcha appears after sending.** That is FormSubmit's default. The honeypot
already stops most bots, so you can skip it by adding this field in
`src/components/Home.astro` beside the others:

```html
<input type="hidden" name="_captcha" value="false" />
```

Fewer people abandon the form, slightly more spam. Your call.

**The form no longer exposes the address** — it posts to the alias above. The
address is still printed in the contact list and used in a `mailto:` link, which
is deliberate: people need a way to write to you directly. If those ever attract
scrapers, the usual fix is to render the address with JavaScript rather than to
remove it.

## Moving to a different service

Change `formAction` in `src/data/site.js` and adjust the hidden fields to whatever
the new service expects. Nothing else in the codebase knows about FormSubmit.
