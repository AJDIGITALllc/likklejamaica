## Title
<!-- concise, present-tense summary e.g. "MVP: feed rebuild endpoint" -->

## PR Type
- draft / ready-for-review

## Summary
Short description of what this PR adds and why.

## Changes
- Bullet list of key changes (files / features)
- e.g. Adds HTTP `rebuildFeed` endpoint and export script

## Affects
- packages/apps/functions, packages/web, etc.

## Why
One-line rationale / user value.

## Checklist
- [ ] Code compiles / app starts
- [ ] Unit tests added/updated
- [ ] Integration/E2E tests added/updated
- [ ] Linted (prettier/eslint)
- [ ] Docs updated (README / changelog)
- [ ] Security review done (if applicable)
- [ ] DB/index migrations noted
- [ ] CI passes

## Testing steps (local)
1. Checkout branch:
   - git fetch origin && git switch feat/your-branch
2. Install & start services:
   - pnpm install
   - pnpm --filter functions dev
   - pnpm --filter web dev
   - pnpm --filter mobile start
3. Run tests:
   - pnpm --filter functions test
   - pnpm --filter web test
4. Manual test (example):
   - curl -X POST -H "Authorization: Bearer $TOKEN" http://localhost:5001/<proj>/us-central1/rebuildFeed -d '{}'
   - Verify output / export in /tmp or Cloud Storage

## QA Notes
- Edge cases to verify
- Performance considerations (expected latency)
- Flakiness to watch for in CI

## Migration / Backwards compatibility
- DB/index migrations or index changes (if any)
- Feature flags / rollout notes

## Related
- Fixes/Closes: #issue-number (if applicable)
- Depends on: PR/ref/branch

## Screenshots / Demos
- Attach screenshots or short GIFs demonstrating feature (where applicable)

## Reviewers / Labels / Milestone / Assignees
- Request review from: @team-member
- Labels: feature / mvp / needs-review
- Milestone: v0.1.0
- Assignees: @owner

## Release notes
One-line user-facing note for changelog.