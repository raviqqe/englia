-- migrate:up
CREATE TABLE word_definitions (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v7 (),
    definition jsonb,
);

-- migrate:down
