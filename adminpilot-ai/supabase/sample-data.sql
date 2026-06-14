insert into public.profiles (user_id, plan)
values ('demo_user', 'pro')
on conflict (user_id) do update set plan = excluded.plan;

insert into public.generations (user_id, generation_type, input, output, tokens_used)
values
('demo_user', 'release_notes', 'Flow approval changes and permission set cleanup.', '## Executive Summary\nRenewal approval automation is ready for release validation.', 480),
('demo_user', 'sandbox_refresh_plan', 'Full sandbox refresh before Q4 UAT.', '## Refresh Objective\nPrepare a clean UAT environment for Q4 validation.', 520);
