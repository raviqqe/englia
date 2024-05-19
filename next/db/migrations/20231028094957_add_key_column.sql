-- migrate:up
ALTER TABLE word_definitions
    ADD COLUMN IF NOT EXISTS key text;

-- migrate:down
