-- migrate:up
CREATE EXTENSION IF NOT EXISTS pg_uuidv7;

CREATE TABLE IF NOT EXISTS word_definitions (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v7 ()
);

-- migrate:down
