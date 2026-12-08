-- Bring inquiries.interest's allowed values in line with the app.
--
-- The live constraint only allowed ten legacy values, so every /contact
-- submission using a current topic ("General Question", "Mission
-- Partnership", "Sponsorship", "In-Kind Support") and every /get-involved
-- volunteer category failed the insert. This widens the check to every
-- value src/lib/validation/inquiry.ts accepts (including the new ROOTS For
-- The 22 categories) while keeping all legacy values, so no existing row can
-- violate it. Idempotent: safe to run more than once.

alter table public.inquiries drop constraint if exists inquiries_interest_check;

alter table public.inquiries add constraint inquiries_interest_check check (
  interest in (
    -- Current /contact topics (SPONSOR_INQUIRY_INTERESTS)
    'Media', 'General Question', 'Mission Partnership', 'Sponsorship', 'In-Kind Support', 'Other',
    -- Current /get-involved volunteer categories (GET_INVOLVED_INTEREST_TYPES)
    'Race Crew', 'Campaign Tent', 'Cheer Squad', 'Social Media Team', 'Invite For The 22',
    -- ROOTS For The 22 (/roots, ROOTS_INQUIRY_INTERESTS)
    'ROOTS: School or District', 'ROOTS: Educator or Counselor', 'ROOTS: Community Organization',
    'ROOTS: Family', 'ROOTS: Partnership',
    -- Retired categories, kept so historical rows stay valid
    'Corporate Sponsor', 'Mile Sponsor', 'In-Kind Sponsor', 'Community Partner',
    'Veteran Athlete', 'First Responder Athlete', 'Civilian Supporter', 'Local Chapter/Event Interest',
    'Beneficiary Organization', 'Community Collaboration'
  )
);
