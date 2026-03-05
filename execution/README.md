# Execution Scripts

Deterministic Python scripts live here.

Each script should:
- Handle one specific task reliably
- Read config from `.env` (via `python-dotenv` or similar)
- Be well-commented
- Be independently testable
- Return clear success/failure signals

Scripts are called by the orchestration layer (the AI agent) based on directives.
