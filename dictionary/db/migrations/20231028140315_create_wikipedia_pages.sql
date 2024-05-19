-- migrate:up
CREATE TABLE IF NOT EXISTS wikipedia_pages (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v7 (),
    version integer,
    key text UNIQUE,
    value jsonb
);

-- migrate:down
