-- Allow /volunteer sign-ups ("Volunteer") in inquiries.interest.
-- Same list as 2026-12-08-inquiries-interest-check.sql plus 'Volunteer';
-- only adds a value, so no existing row can violate it. Idempotent.

alter table public.inquiries drop constraint if exists inquiries_interest_check;

alter table public.inquiries add constraint inquiries_interest_check check (
  interest in (
    'Media', 'General Question', 'Mission Partnership', 'Sponsorship', 'In-Kind Support', 'Other',
    'Race Crew', 'Campaign Tent', 'Cheer Squad', 'Social Media Team', 'Invite For The 22',
    'ROOTS: School or District', 'ROOTS: Educator or Counselor', 'ROOTS: Community Organization',
    'ROOTS: Family', 'ROOTS: Partnership',
    'Volunteer',
    'Corporate Sponsor', 'Mile Sponsor', 'In-Kind Sponsor', 'Community Partner',
    'Veteran Athlete', 'First Responder Athlete', 'Civilian Supporter', 'Local Chapter/Event Interest',
    'Beneficiary Organization', 'Community Collaboration'
  )
);
