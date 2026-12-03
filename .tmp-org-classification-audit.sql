select jsonb_build_object(
  'counts', (
    select jsonb_object_agg(type, records)
    from (
      select coalesce(organization_type, '(unset)') as type, count(*) as records
      from resource_records
      where is_active
      group by organization_type
    ) counts
  ),
  'priority_unset', (
    select count(*)
    from resource_records
    where is_active
      and organization_type is null
      and concat_ws(' ', cost, description) ~* '(insurance|private pay|out-of-pocket|out of pocket|participant fee|registration fee|program fees apply|tuition|membership dues|paid membership|residential charges|monthly rent|residents pay|\$[0-9])'
  ),
  'priority_records', (
    select coalesce(jsonb_agg(jsonb_build_object(
      'name', name,
      'cost', cost,
      'url', url
    ) order by name), '[]'::jsonb)
    from resource_records
    where is_active
      and organization_type is null
      and concat_ws(' ', cost, description) ~* '(insurance|private pay|out-of-pocket|out of pocket|participant fee|registration fee|program fees apply|tuition|membership dues|paid membership|residential charges|monthly rent|residents pay|\$[0-9])'
  )
) as audit;
