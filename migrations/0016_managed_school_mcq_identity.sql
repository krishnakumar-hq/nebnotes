-- Prevent duplicate managed MCQ prompts in the same chapter.
CREATE UNIQUE INDEX IF NOT EXISTS idx_managed_school_mcq_prompt
ON managed_site_content(destination_id, body)
WHERE content_type='question' AND subtype='mcq' AND destination_type='chapter';
