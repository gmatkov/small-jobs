-- Isto pravilo kao u shared/utils/postalCode.ts i na tablici profiles
alter table public.ads
  add constraint ads_postal_code_format
    check (postal_code ~ '^(10\d{3}|[2-4]\d{4}|5[0-3]\d{3})$');
