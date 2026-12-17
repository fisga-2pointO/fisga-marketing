-- Crawler visibility -- run once in the Supabase project SQL Editor.
--
-- Two separate problems, two separate fixes.
--
-- 1. Some crawlers run a real browser engine, so the page beacon fires for
--    them and they land in the numbers looking like people. Baidu's renderer
--    was the great majority of recorded "visits" on fisga.co. A `bot` column on
--    site_events lets the dashboard take them out instead of guessing.
--
-- 2. Most crawlers never run JavaScript at all, so the beacon is blind to
--    them. GPTBot and OAI-SearchBot are in that group, which is why the
--    dashboard showed no AI activity while the server logs showed plenty.
--    Those are read from Caddy's access logs by
--    scripts/import-crawler-hits.mjs and stored in crawler_hits.
--
-- Safe to run more than once.

-- 1 ------------------------------------------------------------------------

alter table public.site_events
    add column if not exists bot text;

do $$
begin
    if not exists (
        select 1 from pg_constraint where conname = 'site_events_bot_ck'
    ) then
        alter table public.site_events
            add constraint site_events_bot_ck
            check (bot is null or char_length(bot) <= 64);
    end if;
end $$;

-- Most reads want people only, which is `bot is null`.
create index if not exists site_events_human_idx
    on public.site_events (ts desc)
    where bot is null;

-- 2 ------------------------------------------------------------------------

create table if not exists public.crawler_hits (
    id     bigint generated always as identity primary key,

    -- When the request reached Caddy, not when it was imported.
    ts     timestamptz not null,

    -- Normalised name: 'GPTBot', 'Baiduspider-render', 'Googlebot'...
    bot    text not null,

    -- The requesting address. Kept because verifying a crawler means checking
    -- that the address really belongs to who the user agent claims, which is
    -- the only defence against a spoofed user agent. These are crawler
    -- infrastructure addresses, not visitors' home connections.
    ip     text,

    path   text not null,
    status integer,

    -- The raw user agent, trimmed. Useful when a new crawler appears and the
    -- normalised name is only 'other'.
    ua     text,

    constraint crawler_hits_bot_ck  check (char_length(bot) <= 64),
    constraint crawler_hits_path_ck check (char_length(path) <= 512),
    constraint crawler_hits_ip_ck   check (ip is null or char_length(ip) <= 45),
    constraint crawler_hits_ua_ck   check (ua is null or char_length(ua) <= 512)
);

-- Re-importing an overlapping log window must not double-count. One crawler
-- cannot make two requests for the same path from the same address in the same
-- instant, so this is a safe natural key.
create unique index if not exists crawler_hits_dedupe_idx
    on public.crawler_hits (ts, ip, path);

create index if not exists crawler_hits_bot_idx
    on public.crawler_hits (bot, ts desc);

alter table public.crawler_hits enable row level security;

-- Same shape as site_events: the importer writes with the public key, and only
-- a signed-in account can read. Note this means anyone holding the public key
-- could insert junk rows, exactly as they already could for site_events. That
-- is the accepted trade for having no server to put in front of it.
drop policy if exists crawler_hits_insert on public.crawler_hits;
create policy crawler_hits_insert
    on public.crawler_hits for insert
    to anon, authenticated
    with check (true);

drop policy if exists crawler_hits_select on public.crawler_hits;
create policy crawler_hits_select
    on public.crawler_hits for select
    to authenticated
    using ((auth.jwt() ->> 'email') in ('ed@fisga.co'));
