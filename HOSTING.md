# Publish with GitHub Pages

This is a static, read-only build of the NYU course-evaluations website. The
evaluation records and student comments are bundled into the app; it needs no
API server, database, credentials, or runtime backend. The export omits the
duplicate standalone JSON files to reduce its size.

## Automatic deployment

The `camakk/NYU-Law-Course-Insights` project site is served at
`https://cameronakker.com/NYU-Law-Course-Insights/` because the account's
user-site repository already uses `cameronakker.com` as its custom domain.
GitHub Pages adds the project repository name to the URL automatically.

1. Add the archive contents directly to the root of the
   `camakk/NYU-Law-Course-Insights` repository.
2. In that repository's **Settings → Pages**, choose **GitHub Actions** as the
   source. Do not set `cameronakker.com` as a custom domain for this project
   repository; it belongs to the user site. The export intentionally has no
   `CNAME` file.
3. Push to `main`, or run **Deploy Static Website** from **Actions**. The
   workflow uploads the flat static export; it does not need a build server.
4. Visit `https://cameronakker.com/NYU-Law-Course-Insights/`.

The domain's DNS must point to GitHub Pages. For an apex domain, GitHub's
recommended A records are:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Remove obsolete `192.30.252.153` and `192.30.252.154` A records. Stale records
can cause requests to reach an old Pages address and produce TLS certificate
errors. HTTPS becomes reliable after the DNS records are corrected and GitHub
Pages provisions a certificate.

The build sets asset URLs to `/NYU-Law-Course-Insights/`, while keeping
`index.html`, assets, and the `404.html` route fallback at the artifact root.
GitHub Pages itself supplies the repository-name path; do not put another
`NYU-Law-Course-Insights/` directory around the built files.

The frontend splits page-specific code so the home screen does not need to load
the grade-distribution, mind-map, or comparison-chart code up front. The full
evaluation snapshot remains in the initial static JavaScript dependency graph,
so browsing works without a backend or separate data-file requests.

## Build the static files locally

From the project root, run:

```sh
pnpm install --frozen-lockfile
GITHUB_PAGES_BASE_PATH=/NYU-Law-Course-Insights/ \
node self-host/build-github-pages.mjs
```

The deployable folder is written to
`generated-artifacts/nyu-course-insights-github-pages/`. It contains the app
files at its root, along with `.github/workflows/deploy-pages.yml`, `.nojekyll`,
and `HOSTING.md`. The ZIP stores these files directly at its root; extract it
into the GitHub repository root rather than keeping an extra wrapper folder.

For a site hosted at a domain root instead of a GitHub project path, rebuild
with `GITHUB_PAGES_BASE_PATH=/`. Do not open `index.html` through a `file://`
URL.

The build uses the evaluation-data snapshot included in the project. Searches,
filters, sorting, rankings, and detail pages run in the browser without
additional data or API requests. Rebuild and redeploy to publish updated data.
