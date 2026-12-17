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
| Place | Country, region and city, from the network the visit arrived on |
| Network | The organisation that owns that network |

Not recorded: names, emails, IP addresses, cookies, anything that follows a
person between sites or between days.

Views of `/analytics` itself are not counted. The dashboard is a page on the
site, so without that rule, checking the numbers would be the biggest single
source of traffic in them.

### How the place is worked out

The site is a static export with no server of its own, so there is no request
handler that could read a visitor's IP address. The browser asks `ipwho.is`
which city its own address maps to, once per visit, and the site stores only
the answer. That service sees the address; we never receive or store it.

Country is almost always right. City points at wherever the provider routes the
connection and can be off by a long way, especially on mobile data. A VPN makes
both the place and the network meaningless.

The network name is the closest honest answer to "which company is this". An
office visitor often shows their employer. Everyone else shows a broadband or
mobile provider, which says nothing about who they are.

---

## One-time setup

### 1. Make the table

If the table already exists from an earlier setup, run
`supabase/site_events_geo.sql` instead, which adds the location columns to it.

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

Five sections, each with its own address so you can bookmark one:

| Tab | Address | What it answers |
|---|---|---|
| Overview | `/analytics#overview` | How much traffic, from where, to which pages |
| Places | `/analytics#places` | A world map, plus country, region, city and network |
| AI visits | `/analytics#ai` | Who arrived from ChatGPT and the rest |
| Campaigns | `/analytics#campaigns` | Tagged links, and the builder that makes them |
| Live | `/analytics#live` | The last 30 minutes, refreshing itself |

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

## Crawlers, and why they need their own tab

The beacon on each page only runs where JavaScript runs. Almost no crawler
executes JavaScript, so GPTBot, OAI-SearchBot, Googlebot's plain fetcher and
most scrapers are invisible to it and always will be. For a long time that made
the dashboard look as though no assistant had ever touched the site, while the
server logs showed GPTBot reading the sitemap.

Two fixes, which is why there are two places crawlers show up.

**Crawlers that do run JavaScript** reach the beacon and otherwise look exactly
like people. Baidu's renderer was the great majority of what this page used to
call visits, and because each rendered page gets its own browsing context,
every one arrived as a separate session. That is what made the visit count
nearly equal the page view count. These are now tagged with a `bot` column as
they are recorded, and every human figure on the dashboard excludes them.

**Everything else** is read from Caddy's access logs and imported by hand:

```
node scripts/import-crawler-hits.mjs            # the whole available log
node scripts/import-crawler-hits.mjs --dry-run  # show, write nothing
```

Needs the Railway CLI signed in and the project linked. Re-running over a
window you have already imported is safe: duplicates are dropped by a unique
index. Run it whenever you want the Crawlers tab brought up to date; nothing
runs it automatically.

**How far back it can see is not up to us.** Railway serves only the running
container's own log and caps a request at 5000 lines, and a deploy starts a
fresh container, so the old log is gone. Measured on 17 Dec 2026, the whole
available log covered 23 hours, and `--since 7d` returned exactly the same rows
as `--since 24h`. Treat roughly a day as the ceiling, less after heavy traffic.
The practical consequence: run the import daily to accumulate a history, and
run it before any deploy, or that day's crawler activity is gone for good. The
script prints the span it actually read, which is the figure to trust over the
span you asked for.

Before the first run, apply `supabase/crawler_visibility.sql` in the Supabase
SQL editor. The site keeps working if you do not, it just has nothing to show.

### Reading the Crawlers tab

`ChatGPT-User` is the one worth watching. Every other name is a machine
building an index. That one fires when a person inside ChatGPT asks it to open
a link, so it means a human was actually sent to the site.

A zero on **AI visits** alongside activity on **Crawlers** is the normal early
state: assistants have read and indexed Fisga, but nobody has clicked through
from one yet. Indexing comes first and referrals follow.

Crawlers are grouped by what they call themselves, which anything can copy. To
confirm a crawler is genuine, check that its address really belongs to who it
claims, which is why `crawler_hits` keeps the IP:

```
host 116.179.37.148     # -> baiduspider-...crawl.baidu.com
```
