-- Adds the location columns to an existing site_events table.
-- Run once in the Supabase project SQL Editor. Safe to run twice.
--
-- If you are setting the table up from scratch, run site_events.sql instead,
-- which already includes these.
--
-- Where this comes from: the browser asks a public lookup service which city
-- its own IP address maps to. That service sees the address; we store only
-- what it returns. The IP address itself is never sent here and never stored.
-- `org` is the organisation that owns the network, which for an office visitor
-- is often the company and for everyone else is their broadband provider.

alter table public.site_events
    add column if not exists country      text,
    add column if not exists country_code text,
    add column if not exists region       text,
    add column if not exists city         text,
    add column if not exists lat          double precision,
    add column if not exists lon          double precision,
    add column if not exists org          text;

do $$
begin
    if not exists (
        select 1 from pg_constraint where conname = 'site_events_cc_ck'
    ) then
        alter table public.site_events
            add constraint site_events_cc_ck
            check (country_code is null or char_length(country_code) = 2);
    end if;

    if not exists (
        select 1 from pg_constraint where conname = 'site_events_place_ck'
    ) then
        alter table public.site_events
            add constraint site_events_place_ck
            check (
                (country is null or char_length(country) <= 64)
                and (region is null or char_length(region) <= 64)
                and (city   is null or char_length(city)   <= 64)
                and (org    is null or char_length(org)    <= 96)
            );
    end if;
end $$;

create index if not exists site_events_country_idx
    on public.site_events (country_code, ts desc)
    where country_code is not null;

-- ---------------------------------------------------------------------------
-- Optional, and not part of the migration above. Run it only if you want to.
--
-- Views of the dashboard itself are not traffic, and the site no longer records
-- them. Rows written before that change are still in the table. The dashboard
-- already leaves them out of every figure it shows, so there is no need to
-- delete anything; this only tidies the stored history.
--
-- Step 1, see what it would remove:
--
--   select path, count(*) from public.site_events
--    where path = '/analytics' or path like '/analytics/%' or path like '/\_\_%'
--    group by path order by count(*) desc;
--
-- Step 2, remove it. This cannot be undone:
--
--   delete from public.site_events
--    where path = '/analytics' or path like '/analytics/%' or path like '/\_\_%';
-- ---------------------------------------------------------------------------
