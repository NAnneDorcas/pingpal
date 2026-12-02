-- M2/M3 local-development seed: entirely fictional identities and profiles.

insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
)
select
  '00000000-0000-0000-0000-000000000000',
  id,
  'authenticated',
  'authenticated',
  email,
  'fictional-test-only',
  timezone('utc', now()),
  '{"provider":"email","providers":["email"]}',
  '{"declared_18_plus":true,"policy_version":"m2-v1"}',
  timezone('utc', now()),
  timezone('utc', now())
from (
  values
    ('10000000-0000-0000-0000-000000000001'::uuid, 'mira.kask@example.test'),
    ('10000000-0000-0000-0000-000000000002'::uuid, 'alex.petrov@example.test'),
    ('10000000-0000-0000-0000-000000000003'::uuid, 'sofija.ozola@example.test'),
    ('10000000-0000-0000-0000-000000000004'::uuid, 'juhan.lepp@example.test'),
    ('10000000-0000-0000-0000-000000000005'::uuid, 'anna.berg@example.test'),
    ('10000000-0000-0000-0000-000000000006'::uuid, 'mark.laur@example.test'),
    ('10000000-0000-0000-0000-000000000007'::uuid, 'straße.test@example.test'),
    ('10000000-0000-0000-0000-000000000008'::uuid, 'élodie.garcia@example.test')
) fictional(id, email)
on conflict (id) do nothing;

insert into public.player_profiles (
  user_id, display_name, display_name_search_key, primary_city, short_bio, created_at, updated_at
) values
  ('10000000-0000-0000-0000-000000000001', 'Mira Kask', 'mira kask', 'Tallinn', 'Fictional relaxed recreational player.', timezone('utc', now()), timezone('utc', now())),
  ('10000000-0000-0000-0000-000000000002', 'Alex Petrov', 'alex petrov', 'Tallinn', 'Fictional doubles enthusiast.', timezone('utc', now()), timezone('utc', now())),
  ('10000000-0000-0000-0000-000000000003', 'Sofija Ozola', 'sofija ozola', 'Riga', 'Fictional badminton player.', timezone('utc', now()), timezone('utc', now())),
  ('10000000-0000-0000-0000-000000000004', 'Juhan Lepp', 'juhan lepp', 'Tallinn', 'Fictional table tennis player.', timezone('utc', now()), timezone('utc', now())),
  ('10000000-0000-0000-0000-000000000005', 'Anna Berg', 'anna berg', 'Helsinki', 'Fictional tennis player.', timezone('utc', now()), timezone('utc', now())),
  ('10000000-0000-0000-0000-000000000006', 'Mark Laur', 'mark laur', 'Vilnius', 'Fictional padel player.', timezone('utc', now()), timezone('utc', now())),
  ('10000000-0000-0000-0000-000000000007', 'Maße Test', 'masse test', 'Riga', 'Fictional full-case-fold test profile.', timezone('utc', now()), timezone('utc', now())),
  ('10000000-0000-0000-0000-000000000008', 'Élodie García', 'elodie garcia', 'Helsinki', 'Fictional accented-name profile.', timezone('utc', now()), timezone('utc', now()))
on conflict (user_id) do update
set display_name = excluded.display_name,
    display_name_search_key = excluded.display_name_search_key,
    primary_city = excluded.primary_city,
    short_bio = excluded.short_bio,
    updated_at = timezone('utc', now());

insert into public.player_sports (user_id, sport, skill_level) values
  ('10000000-0000-0000-0000-000000000001', 'Badminton', 'Beginner'),
  ('10000000-0000-0000-0000-000000000001', 'Table Tennis', 'Intermediate'),
  ('10000000-0000-0000-0000-000000000002', 'Badminton', 'Intermediate'),
  ('10000000-0000-0000-0000-000000000003', 'Badminton', 'Advanced'),
  ('10000000-0000-0000-0000-000000000004', 'Table Tennis', 'Intermediate'),
  ('10000000-0000-0000-0000-000000000005', 'Tennis', 'Advanced'),
  ('10000000-0000-0000-0000-000000000006', 'Padel', 'Beginner'),
  ('10000000-0000-0000-0000-000000000007', 'Pickleball', 'Beginner'),
  ('10000000-0000-0000-0000-000000000008', 'Tennis', 'Intermediate')
on conflict (user_id, sport) do update
set skill_level = excluded.skill_level;

insert into public.profile_contacts (user_id, kind, value, is_public) values
  ('10000000-0000-0000-0000-000000000001', 'Instagram', 'mira-fictional', true),
  ('10000000-0000-0000-0000-000000000001', 'Phone', '+000000000001', false),
  ('10000000-0000-0000-0000-000000000002', 'Telegram', '@alex-fictional', true),
  ('10000000-0000-0000-0000-000000000008', 'Instagram', 'elodie-fictional', false)
on conflict (user_id, kind) do update
set value = excluded.value,
    is_public = excluded.is_public,
    updated_at = timezone('utc', now());

-- M4 fictional conversation fixtures
insert into public.conversations (
  id,
  participant_low_id,
  participant_high_id,
  created_by,
  last_message_sequence,
  created_at
) values (
  '20000000-0000-0000-0000-000000000001',
  '10000000-0000-0000-0000-000000000001',
  '10000000-0000-0000-0000-000000000002',
  '10000000-0000-0000-0000-000000000001',
  3,
  timezone('utc', now())
)
on conflict (participant_low_id, participant_high_id) do update
set last_message_sequence = excluded.last_message_sequence,
    created_at = excluded.created_at;

insert into public.messages (
  id,
  conversation_id,
  sender_id,
  sequence,
  body,
  created_at
) values
  (
    '30000000-0000-0000-0000-000000000001',
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    1,
    'Would you like to play badminton this weekend?',
    timezone('utc', now())
  ),
  (
    '30000000-0000-0000-0000-000000000002',
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000002',
    2,
    'Yes, that sounds great.',
    timezone('utc', now())
  ),
  (
    '30000000-0000-0000-0000-000000000003',
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    3,
    'I usually play at a relaxed beginner level.',
    timezone('utc', now())
  )
on conflict (conversation_id, sequence) do update
set body = excluded.body,
    sender_id = excluded.sender_id,
    created_at = excluded.created_at;

insert into public.moderation_roles (
  user_id,
  role,
  granted_by
) values (
  '10000000-0000-0000-0000-000000000001',
  'admin',
  '10000000-0000-0000-0000-000000000001'
)
on conflict (user_id, role) do nothing;
