# Contributing

Thanks for your interest in improving Quick.!

## Workflow

1. Fork the repository and create a branch from `main`:
   `feat/short-name`, `fix/short-name`, `docs/short-name`, `chore/short-name`, `test/short-name`.
2. Make your change in small, focused commits.
3. Make sure everything passes locally:

   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```

4. Open a pull request using the template. Describe **what** changed and **why**.

## Commit messages

This project follows [Conventional Commits](https://www.conventionalcommits.org):

```text
type(scope): short summary in the imperative mood
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `ci`.
Example: `feat(api): add rate limiting to the contact endpoint`.

## Code style

- TypeScript strict mode. Do not use `any`; prefer precise types and `unknown` with narrowing.
- Comments are written in English and explain **why**, not what.
- Animations may only change `transform`, `opacity` or `background-position`, and must respect `prefers-reduced-motion`.
- New API routes need validation and tests in `tests/`.
- Follow `.editorconfig` (2 spaces, LF line endings).
