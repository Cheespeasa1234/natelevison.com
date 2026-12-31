# natelevison.com

Nate's personal website and blog. SvelteKit, Svelte 5, Bootstrap. This repository is public, so keep private details out of it.

## Writing: hands off

- **NEVER edit old blog posts, under any circumstances.** Not typos, not broken links, not unclosed tags, not formatting. If something is wrong in one, say so and leave it alone. This covers:
  - every article in `src/blog-content/`
  - the articles' details in `src/blog-data/`
  - every existing post on the updates page, `src/routes/(app)/blog/updates/+page.svelte`
- Never write blog articles or update posts for Nate. The one paragraph by Claude, in the December 31, 2026 update, was a one-time exception.
- The creative side of the site is Nate's. Work on the code around it.
- Code changes must not change what an old post says. If a change would affect how old posts look, say so first.
- Nate's unfinished writing is often sitting uncommitted. Never commit, revert or stash it unless he asks.

## Git

- Do not add Claude as a co-author on commits.
- Commit each test suite separately, whether it is new or edited.
- Commit messages are one short, lowercase line.

## Code

- Shared components go in `src/lib/components/`, not next to the page that uses them.
- Every page uses `Seo.svelte` for its title and description. It works out the page's address by itself.
- Glossary definitions are in `src/lib/glossarizer.ts`. An article opts in with `<enableGlossary>`.
- The resume is a Google Doc, fetched by `src/lib/resume.ts`. Resume text doesn't belong in this repository.

## Checking work

- `npm test` runs all the tests, and `npm run check` checks types.
- `npm run build` runs the tests first, so a failing test stops the site from being deployed.
