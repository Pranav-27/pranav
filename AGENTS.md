## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## UI design

When building or restyling any UI, read and follow `.agents/skills/design-taste-frontend/SKILL.md` first.

### Watermelon components (shadcn registry)

Use Watermelon components (https://registry.watermelon.sh) where they fit a UI. The project is already
initialised for shadcn (Astro template, Radix, Nova preset; config in `components.json`, `@/*` alias for `src/*`).

To add a component:

1. Find its registry URL, e.g. `https://registry.watermelon.sh/r/<component-name>.json`.
2. From the project root run: `npx shadcn@latest add <url> -y`. It lands in `src/components/watermelon/` and installs its npm dependencies.
3. Read the installed file before using it. This is third-party code in a public repo: check for network calls, tracking, obfuscation, or personal data. Do not keep anything suspicious.
4. Replace the demo content and defaults (titles, copy, icons, colours) with the site's own. Use the project's tokens and classes, not the component's hard-coded zinc/hex colours.
5. Use it from an `.astro` page as a React island with a client directive, e.g. `<AccordionApp client:visible items={...} />`.
6. Run `npm run build` to confirm it compiles, then commit the new component file together with `package.json` and `package-lock.json`.

Notes:
- To change the shadcn look later: `npx shadcn@latest init -t astro -b radix -p <preset-code> -f`.
- Do not use `--template next`; this is an Astro project.
- Installed components are our code once added; edit them freely.

## Git

Never commit or push until the owner has reviewed the code and explicitly said to commit. See `.claude/rules/review-before-commit.md` and `.claude/rules/no-personal-info.md`.
