# Traffic analytics setup

First-party traffic tracking for fisga.co, with a private dashboard at
`/analytics` and a builder for campaign links.

Nothing here uses cookies, IP addresses or any third party. The data lives in
our own Supabase project and goes nowhere else, so the site still needs no
cookie banner for it.

Supabase project: **Fisga Website** (`yakrfqkobcqwznherhph`).

---

## What gets recorded

| Thing | What it means |
|---|---|
| Page view | Someone loaded a page |
| Visit | One person in one sitting. A random id that dies when the tab closes. |
| Link tap | Someone left by a link: email, phone, LinkedIn, the contact card, Book a call |
| Source | The site that sent them, or the `utm_source` on a campaign link |
| Campaign | The `utm_campaign` on a link made in the builder |

Not recorded: names, emails, IP addresses, cookies, anything that follows a
person between sites or between days.

---

## One-time setup

### 1. Make the table

Open the SQL editor for the **Fisga Website** project, paste the whole of
`supabase/site_events.sql`, and run it.

It creates the table and sets the two permissions that matter: the website may
add rows, and only the named account may read them.

The read policy names `ed@fisga.co` rather than allowing every signed-in user,
because this Supabase project has other users and "signed in" is not the same
thing as "me". To give someone else access, add their address to the list in
that policy and run it again.

### 2. Make your login

In the same project, go to **Authentication → Users → Add user**, and create one
for **ed@fisga.co** with a password you choose. That is the login for
`/analytics`, and it has to be the same address named in the read policy above
or the dashboard will sign in and show nothing.

Use **Auto Confirm User** so it works straight away.

### 3. Set the two build variables

Railway, the `fisga-marketing` service, **Variables**:

```
NEXT_PUBLIC_SUPABASE_URL=https://yakrfqkobcqwznherhph.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<the project's publishable key>
```

The publishable key is under **Project Settings → API keys**. It is meant to be
public and ships inside the page, which is why it can only insert, never read.

Both have to be set **before the build**, not at run time: this is a static
export, so their values are baked into the pages when Railway builds them.

### 4. Deploy

The tracker starts recording on the first page load after the deploy. It ignores
anything that is not `fisga.co` or `www.fisga.co`, so local work and preview
builds stay out of the numbers.

---

## Using it

### The dashboard

`https://www.fisga.co/analytics` — sign in with the account from step 2. It is
`noindex` and absent from the sitemap, so it will not turn up in search.

Pick 7, 30 or 90 days. Everything on the page follows that choice.

### Making a campaign link

Use the builder at the bottom of the dashboard rather than writing tags by hand.
It tidies what you type, so "LinkedIn" and "linkedin " both become `linkedin`
and stay one row in the report instead of two.

Three questions matter:

- **Where are you posting it** becomes `utm_source`: linkedin, newsletter, a directory
- **How are they getting it** becomes `utm_medium`: social, email, print
- **Which push is this** becomes `utm_campaign`: use the *same* name on every
  link in one campaign, or it splits into several rows

### Short links

Three live in the `Caddyfile`, for places where a long tagged URL will not fit:

| Link | Goes to | Tagged as |
|---|---|---|
| `fisga.co/go/card` | `/ed` | business-card / print / ed-card |
| `fisga.co/go/li` | `/` | linkedin / social / li-profile |
| `fisga.co/go/nl` | `/` | newsletter / email / building-fisga |

To add one, copy a line in the `Caddyfile` and change the code and the tags.
They are 302s on purpose, so where they point can change later.

---

## Where campaign names show up on leads

The contact and early access forms now send the campaign that first brought the
visitor along with the submission, so the Google Sheet shows which push produced
each lead. It is the *first* campaign of the session: someone can arrive on a
campaign link and fill the form three pages later, and it still gets the credit.

---

## Troubleshooting

**The dashboard says "Not connected yet".** The two build variables are missing.
They have to be set before the build, so set them and redeploy.

**Signed in, but everything is zero.** Either the account is not one named in
the read policy (step 1), the table does not exist yet, or nothing has been
recorded since the deploy. Visit the live site in another tab and reload.

**"That email and password did not match."** The user from step 2 was not
created, or was created without Auto Confirm.

**A range warns that it has too many events.** The page loads up to 25,000
events. Pick a shorter range for an exact count.
