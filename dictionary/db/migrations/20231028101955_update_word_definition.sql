-- migrate:up
ALTER TABLE word_definitions
    DROP COLUMN IF EXISTS document,
    ADD UNIQUE (key);

-- migrate:down
