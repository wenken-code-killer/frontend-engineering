# Contributing

Thank you for improving the **Frontend Engineering Skill**.

## Principles

1. **Independent**: do not introduce hard dependencies or submodules on other named skill repositories, and do not mirror framework documentation in this repository.
2. **Restraint**: prefer improving the clarity of documents and rules over expanding the body without evidence.
3. **Confirmation-based**: changes involving `design/` visual rules, the runtime security policy, or the P0–P3 risk levels must state their impact explicitly in the PR.
4. **Traceable**: for architecture-level changes, describe the scope of impact in the PR.

## Suggested workflow

1. Fork / branch
2. Make small changes; explain "why"
3. If adding a rule: update `rules/catalog.md` and the corresponding category (per-change count ≤ a reasonable number)
4. If changing `design/`: confirm there is no conflict with the §1 foundation, the §4 closed value list, or the §1 gradient whitelist
5. Open a PR: state the problem, the solution, and whether it becomes a long-term rule

## What not to do

- Pasting an entire external skill or official platform documentation into this repository
- Adding framework API / lifecycle summaries to this repository (framework knowledge always comes from official docs; see the tech stack stance in SKILL.md)
- Committing secrets, personal project paths, client data, or PII
- Writing a single unverified experience directly into `reference.md` / `pitfalls.md`

Contributors and users are also bound by [DISCLAIMER.md](DISCLAIMER.md) and [LICENSE](LICENSE).

## Local usage

Place this directory at `~/.cursor/skills/frontend-engineering/` (on Windows: `%USERPROFILE%\.cursor\skills\frontend-engineering\`)
or at `.cursor/skills/frontend-engineering/` in your project, then enable it in the conversation.
