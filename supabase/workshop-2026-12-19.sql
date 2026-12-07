-- =====================================================================================================
-- Career Gyan · Study in Europe Workshop, Saturday 19 December 2026   (2026-12-07)
-- Run in Supabase > SQL Editor. OPTIONAL: the website works without it (the first registration creates the
-- form row automatically at the Workshop price, but with NO seat limit). Run it to enforce the 20-seat limit
-- and to close the 5 Dec form.
-- Registrations go to the same public.registrations table and the same Edge Functions as before; they are
-- told apart by form_name (this must match FORM_NAME in workshops/study-abroad-workshop-2026-12-19.html).
-- =====================================================================================================

-- 1. The 19 Dec form, capped at 20 seats like 5 Dec (the page says "Only 20 seats"). Use null for no limit.
insert into public.forms (form_name, category, price_paise, seat_limit, is_open, event_date, event_time, venue) values
  ('Study in Europe Workshop - 19 Dec 2026', 'Workshop', 144900, 20, true,
   'Saturday, 19 December 2026', '11:00 AM – 1:00 PM',
   'Career Gyan Jayanagar Office, 41, 7th B Main Rd, 4th Block, Jayanagar, Bengaluru 560011')
on conflict (form_name) do update set
  category = excluded.category, price_paise = excluded.price_paise, seat_limit = excluded.seat_limit,
  is_open = excluded.is_open, event_date = excluded.event_date, event_time = excluded.event_time, venue = excluded.venue;

-- 2. The 5 Dec workshop is over and its form is gone from the website: close it too, so nobody can
--    register for it by calling the API directly. (Existing registrations and payments are not touched.)
update public.forms set is_open = false where form_name = 'Personality Workshop';

-- 3. Check
select * from public.form_registration_summary;
