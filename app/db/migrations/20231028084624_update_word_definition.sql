-- migrate:up
ALTER TABLE word_definitions
    ADD COLUMN IF NOT EXISTS document jsonb,
    ADD COLUMN IF NOT EXISTS version integer;

-- migrate:down
