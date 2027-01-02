-- What Dodo last told us about a subscription. Dodo is the authority: this is only its latest answer.
create table subscription (
  id text primary key,
  user_id text not null references "user" (id) on delete cascade,
  customer_id text not null,
  plan text not null,
  status text not null,
  period_start timestamptz,
  period_end timestamptz,
  ends_at_period_end boolean not null,
  refunded boolean not null,
  created_at timestamptz not null,
  synced_at timestamptz not null default now()
);
create index subscription_user on subscription (user_id);

-- The one checkout a person has open.
create table checkout (
  user_id text primary key references "user" (id) on delete cascade,
  session_id text not null,
  plan text not null,
  url text not null,
  expires_at timestamptz not null
);

-- Where somebody uses Pro. The id is a hash made on that computer.
create table computer (
  user_id text not null references "user" (id) on delete cascade,
  id text not null,
  name text not null,
  added_at timestamptz not null default now(),
  seen_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- The webhooks that were handled, so that one that comes twice does nothing.
create table webhook_event (
  id text primary key,
  type text not null,
  handled_at timestamptz not null default now()
);

-- When sign-in links were sent to an address, so that nobody's inbox can be filled. The address is hashed.
create table mail_sent (
  address text not null,
  sent_at timestamptz not null default now()
);
create index mail_sent_address on mail_sent (address, sent_at);
