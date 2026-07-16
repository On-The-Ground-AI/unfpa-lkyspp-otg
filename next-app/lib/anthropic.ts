/**
 * Single source of truth for the Claude model used by the app.
 *
 * Must be a currently-served model ID — retired models make the API return
 * 404 not_found_error for every request regardless of API key, which the
 * chat UI surfaces as a generic "AI service error".
 * (claude-sonnet-4-20250514 was retired on 2026-06-15 and broke the app
 * this way; claude-sonnet-5 is its recommended replacement.)
 *
 * Current model list: https://platform.claude.com/docs/en/about-claude/models/overview
 */
export const CLAUDE_MODEL = 'claude-sonnet-5';
