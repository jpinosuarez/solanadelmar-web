# GitHub & Version Control Protocol (AI Agent Boundaries)

## Permitted Git Commands (Read-Only Only)
- You MAY run read-only inspection commands: `git status`, `git diff`, `git log -n 10 --oneline`, `git branch`.

## Restricted & Forbidden Git Actions
- NEVER run `git push`, `git push --force`, `git reset --hard`, `git clean -fd`, `git rebase`, or `git merge`.
- NEVER commit directly to `main`.
- NEVER run `git commit` or switch branches unless the user explicitly asks you to do so in the current turn.
- NEVER create or commit `.env` files containing secrets or personal phone numbers; update `.env.example` only.

## Required End-of-Task Output
When finishing an implementation task:
1. Run `npx astro check && npm run build`.
2. Summarize modified files cleanly.
3. Propose one Conventional Commit message in English using format `<type>(<scope>): <imperative summary>` (allowed types: `feat`, `fix`, `style`, `refactor`, `perf`, `chore`, `docs`, `a11y`, `seo`).
4. Remind the user to review `git diff` before committing to their feature branch.