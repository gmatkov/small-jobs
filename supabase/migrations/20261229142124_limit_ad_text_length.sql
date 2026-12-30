alter table public.ads
  add constraint ads_title_max_length check (char_length(title) <= 100),
  add constraint ads_description_max_length check (char_length(description) <= 1000);
