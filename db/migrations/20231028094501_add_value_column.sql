-- migrate:up
ALTER TABLE word_definitions
    ADD COLUMN IF NOT EXISTS value jsonb;

-- migrate:down
