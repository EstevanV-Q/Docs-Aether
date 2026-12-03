# Aether Panel Docs

Documentation website for Aether Panel, built with Starlight.

The English pages live at the root of `src/content/docs/` and the Spanish pages in
`src/content/docs/es/`. Both trees are generated from the `Aether-docs/` directory at the
repository root.

## Commands

All commands are run from this directory:

| Command              | Action                                          |
| :------------------- | :---------------------------------------------- |
| `pnpm install`       | Installs dependencies                           |
| `pnpm run dev`       | Starts the local dev server at `localhost:4321` |
| `pnpm run build`     | Builds the production site to `./dist/`         |
| `pnpm run preview`   | Previews the build locally                      |
| `pnpm run sync-docs` | Regenerates the content from `Aether-docs/`     |
| `pnpm run linkcheck` | Builds and validates internal links             |
| `pnpm run astro ...` | Runs Astro CLI commands like `astro check`      |

## Editing the documentation

Edit the Markdown files in `Aether-docs/en/` and `Aether-docs/es/`, then run
`pnpm run sync-docs` to import them. The sync script:

- copies both locales into the Starlight content collection;
- turns `README.md` files into `index.md` pages and removes numeric file name prefixes;
- adds the Starlight frontmatter (`title` and `description`);
- rewrites relative Markdown links to absolute, locale-aware routes.

Do not edit files in `src/content/docs/` directly: they are overwritten on the next sync.

## Deploying to Vercel

The repository includes a root `vercel.json` configured for this docs site. When importing the
repository into Vercel:

- Keep the **Root Directory** at the repository root (do not set it to `docs/`).
- Let Vercel use the build settings from `vercel.json`.
- The build command is `pnpm build && pnpm --filter starlight-docs build`.
- The output directory is `docs/dist`.
- No environment variables are required.
- Set the production domain to `docs.aetherpanel.es`, or update `site` in `docs/astro.config.mjs`.

Vercel does not run `sync-docs` during deployment. Run it locally and commit the generated content
in `src/content/docs/` before pushing. The `Aether-docs/` source is only needed for local
regeneration.
