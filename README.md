# Elsa Wubie — General Portfolio

Run `npm.cmd run dev` on Windows, or `npm run dev` elsewhere, then open the URL printed in the terminal.

## Deploy to Vercel

Import this repository with **Root Directory** set to its root (`./`) and **Framework Preset** set to **Other**. The checked-in `vercel.json` configures `npm run build` and the `public` output directory. No dependency installation is required. Use Node.js 22 or newer.

Add `DATABASE_URL` in Vercel's project environment variables using the same Neon connection string as the AI portfolio. Enable it for Production and Preview as needed, then redeploy. This secret is used only by `/api/projects`; it is never included in browser assets. Project cards require this connection.

Both focus cards read `public.portfolio_published_projects` in Portfolio Studio order (`sort_order, id`). Publish projects in Portfolio Studio with Software Engineering or AI Engineering enabled to display them under the corresponding focus. The view excludes unpublished projects; do not switch this reader back to the legacy `public.projects` table or add a separate sample filter. The database reader needs SELECT access to the shared view. No project list is copied into the build, so publishing changes appear on the next request without rebuilding.

Run `npm run check` before deployment. It includes regression tests for the publishing contract, field mapping, empty results, and API failures. Vercel builds also query the configured database before producing the site and fail if it cannot be read. A local build without Vercel environment settings does not verify production credentials.

If `/api/projects` returns 503, inspect its `X-Projects-Error` response header or the Vercel function log. `DATABASE_NOT_CONFIGURED` means the deployed function has no DATABASE_URL; `DATABASE_URL_INVALID` means the value is malformed or is not a Neon Postgres URL; `DATABASE_UNREACHABLE` means the request could not reach Neon; `DATABASE_QUERY_FAILED` means Neon rejected the query (check credentials, database branch, schema, and SELECT permissions). Update the General-portfolio Vercel project, not only the AI portfolio project, and redeploy after changing an environment variable. Never place the connection string in frontend code or use a public-prefixed variable.

The app files in `elsa-portfolio/` must be regular tracked files, not a Git submodule. The previous nested Git history is preserved locally in `.local-history/elsa-portfolio.git`, which is ignored. Sites builds remain available with `npm --prefix elsa-portfolio run build`.
