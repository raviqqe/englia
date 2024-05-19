-- migrate:up
CREATE TABLE IF NOT EXISTS
CACHE (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v7 (),
    type text,
    version integer,
    key text,
    value jsonb,
    UNIQUE (type, key)
);

-- migrate:down
