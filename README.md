# Rick Jones Paintings

Static website for the watercolor painter Rick Jones. Built with [Eleventy](https://www.11ty.dev/) (v3),
hosted on GitHub Pages, and edited through [Pages CMS](https://pagescms.org). No database, no server.

Live site: https://rickjonespaintings.github.io/rickjonespaintings/

## How it works

- Content is plain Markdown with a little front matter, in `src/`.
- Editors change content at https://app.pagescms.org. Every save is a commit to `main`.
- Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages (takes a minute or two).

## Local preview

Needs Node 22.

```sh
npm ci
npm start          # preview at http://localhost:8080/, rebuilds on save
npm run build      # one-off build into _site/
```

To build exactly as GitHub Pages does (under the repository sub-path):

```sh
npx @11ty/eleventy --pathprefix=/rickjonespaintings/
```

The prefix comes from the `--pathprefix` flag (or the `PATH_PREFIX` environment variable) and defaults to `/`.
The workflow takes it from GitHub, so moving to a custom root domain later needs no code change.
Always write links and image paths in content from the root (`/about/`, `/media/x.jpg`); the build adds the prefix.

## One-time setup on GitHub

1. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the workflow by hand from the **Actions** tab).
3. Sign in at https://app.pagescms.org with GitHub, install the Pages CMS GitHub app on this repository and open it.
   The editing screens are defined by `.pages.yml`. The editor can then be invited by email from inside the CMS.

## Working on this from a new computer

Install Git and Node 22, clone this repository, then `npm ci` and `npm start`. A fuller step-by-step guide, including how to use an AI assistant (Claude Code) on the project, is in `docs/SETUP.md` of the private companion repository `rickjonespaintings/website_tools`.

That repository also holds the scripts that built the content from Rick's original documents and photos, and the full project history. It is only needed for importing more of the original material; this repository is complete on its own. `CLAUDE.md` here gives an AI assistant the context for this repository.

## Where things live

| Path | What |
| --- | --- |
| `src/index.md` | Home page (title, tagline, cover, welcome text) |
| `src/reads/*.md` | Short reads |
| `src/demos/*.md` | Step-by-step demos (`steps` list in the front matter) |
| `src/pages/*.md` | Plain pages; `about.md` is served at `/about/` |
| `src/_data/site.json` | Site name, tagline, footer, Start-here intro, menu |
| `src/media/` | Uploaded pictures, referenced as `/media/...` |
| `src/files/` | Audio and PDFs, referenced as `/files/...` (copied as-is) |
| `src/lists/` | Templates for `/reads/`, `/start-here/`, `/demos/`, 404 |
| `src/_includes/` | Layouts and partials (Nunjucks) |
| `src/assets/site.css` | The one stylesheet |
| `src/**/*.11tydata.js`, `src/index.11tydata.js` | Layout and URL for each folder, so content files need none |
| `eleventy.config.js` | Build settings, collections, topic order, image pipeline |
| `.pages.yml` | Pages CMS editing screens |

## Things to know

- `published: false` in a content file means it is not built and is left out of every list.
- Pictures: every `<img>` pointing at `/media/...` is replaced at build time by resized WebP and JPEG versions
  (480, 900 and 1600 pixels wide) in `_site/img/`. The originals are never published, so a plain link to a
  `/media/...` file will not work; put downloadable files in `src/files/` instead.
  A picture path that points at a missing file does not stop the build; it shows as a broken picture.
- The list of topics and their order is in two places that must match: `TOPICS` in `eleventy.config.js`
  and the `topic` choices in `.pages.yml`.
- Markdown bodies are not run through a template language, so editors can type anything safely.
- A demo's `video` is embedded only if it is a YouTube or Vimeo address.
