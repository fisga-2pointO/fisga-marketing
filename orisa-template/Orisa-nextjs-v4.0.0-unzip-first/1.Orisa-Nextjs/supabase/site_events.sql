-- site_events -- first-party traffic analytics for fisga.co
-- Run once in the Supabase project SQL Editor.
--
-- The site writes rows from the browser with the public anon key, so RLS has to
-- let `anon` INSERT. It must never let anon read: traffic data is ours, not the
-- visitor's. Reading is granted to signed-in users only, which is what the
-- /analytics page uses after you log in.
--
-- Nothing here identifies a person. There is no cookie, no IP address and no
-- email. `visit` is a random string that lives in one browser tab and is thrown
-- away when the tab closes, which is only enough to tell one visit from another.

create table if not exists public.site_events (
    id           bigint generated always as identity primary key,
    ts           timestamptz not null default now(),

    -- 'view' when a page loads, 'click' when someone leaves by a link
    kind         text not null default 'view',
    path         text not null,
    -- for clicks: which link, e.g. 'book-a-call', 'contact-card', 'out:linkedin.com'
    label        text,

    -- hostname only, never the full referring URL
    ref_host     text,

    utm_source   text,
    utm_medium   text,
    utm_campaign text,
    utm_content  text,
    utm_term     text,

    -- short-link code, from the ?fz= parameter the /go links add
    tag          text,

    -- random per-tab id, cleared when the tab closes
    visit        text,
    device       text,

    constraint site_events_kind_ck   check (kind in ('view', 'click')),
    constraint site_events_path_ck   check (char_length(path) <= 512),
    constraint site_events_label_ck  check (label is null or char_length(label) <= 128),
    constraint site_events_ref_ck    check (ref_host is null or char_length(ref_host) <= 253),
    constraint site_events_tag_ck    check (tag is null or char_length(tag) <= 64),
    constraint site_events_visit_ck  check (visit is null or char_length(visit) <= 32),
    constraint site_events_device_ck check (device is null or device in ('phone', 'tablet', 'desktop'))
);

create index if not exists site_events_ts_idx
    on public.site_events (ts desc);
create index if not exists site_events_path_idx
    on public.site_events (path, ts desc);
create index if not exists site_events_campaign_idx
    on public.site_events (utm_campaign, ts desc)
    where utm_campaign is not null;
create index if not exists site_events_tag_idx
    on public.site_events (tag, ts desc)
    where tag is not null;

alter table public.site_events enable row level security;

-- Anyone visiting the site may add a row, and that is all they may do.
drop policy if exists "anon can record events" on public.site_events;
create policy "anon can record events"
    on public.site_events
    for insert
    to anon
    with check (true);

-- Only the named account can read the data back.
--
-- "to authenticated" on its own would mean every confirmed user in this
-- Supabase project, which is not the same thing as "me". This project already
-- has other users, so the policy names the one address instead.
--
-- To let someone else in, add their address to the list.
drop policy if exists "signed in can read events" on public.site_events;
drop policy if exists "named accounts can read events" on public.site_events;
create policy "named accounts can read events"
    on public.site_events
    for select
    to authenticated
    using ((auth.jwt() ->> 'email') in ('ed@fisga.co'));
