# Review before commit

The owner must check all code before it is committed. Claude never commits or pushes on its own initiative.

Before any commit:
1. Stop after the work is done and say what changed: list the files and summarise the diff.
2. Wait for the owner to review it and say explicitly to commit (e.g. "commit", "looks good, commit it").
3. Only then stage the specific files, commit, and (if asked) push.

Rules:
- An earlier "yes, commit" does not cover later changes. Ask again for each new commit.
- Never use `git commit -a`, `git add -A`, or amend or force-push without the owner asking for that exact action.
- This applies to subagents and hooks too.
- This rule is in addition to `no-personal-info.md`. Both must pass.
