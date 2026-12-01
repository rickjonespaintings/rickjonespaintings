# Rick Jones Paintings: notes for AI assistants

This file gives an AI assistant the context needed to keep building and editing this site. `README.md` covers the same ground for a human maintainer; read both. A private companion repository, `rickjonespaintings/website_tools`, holds the import scripts and the detailed project history; see "The companion repository" below.

## What this is and who it is for

- A website for **Rick Jones**, a self-taught watercolor landscape painter and teacher in the North Carolina Piedmont (Yadkin, Forsyth and Davie Counties).
- The content comes from his manuscript *A Painter's Guide for Watercolor Landscapes* (2019), a written version of his class, plus photo sequences of paintings in progress.
- Live at https://rickjonespaintings.github.io/rickjonespaintings/ . The repo is **public**.
- **Rick edits the site himself** through Pages CMS (https://app.pagescms.org). He is comfortable in Word and is not technical. The first priority in every change is that he can still add and edit pages, pictures, links and the menu on his own, through forms.
- A technical helper maintains the build and uses an AI assistant for larger changes.

### How the content is shaped, and why

The project began as a seminar on aerial perspective for advanced students, grew into a book, and then gained beginner material. Rick found the whole course too much for students of mixed ages and levels, so the writing is presented as **short standalone reads** (one idea each, about 150–500 words), each marked Beginner or Advanced:

- Beginners follow the **Start here** reading list.
- **Aerial perspective** is the heart of the course and is kept together as its own topic.
- **Demos** show a painting step by step with a photo and caption per step.
- In the class itself, a student brings a landscape photo, paints it with Rick's help and takes a small painting home.

## How it is built

- **Eleventy 3** (`@11ty/eleventy`) with `@11ty/eleventy-img`. Node 22. Templates are Nunjucks. One hand-written stylesheet. No frameworks, external fonts, CDNs or trackers.
- **GitHub Pages**, deployed by `.github/workflows/deploy.yml` on every push to `main`. A deploy takes one to two minutes.
- **Pages CMS** editing screens are defined in `.pages.yml`. Every save in the CMS is a commit to `main`.

```sh
npm ci
npm start                                           # preview at http://localhost:8080/
npm run build                                       # build into _site/
npx @11ty/eleventy --pathprefix=/rickjonespaintings/   # build exactly as GitHub Pages does
```

A full build re-encodes about 115 images and takes 30–40 seconds.

## Where things live

| Path | What |
| --- | --- |
| `src/index.md` | Home page: `title`, `tagline`, `cover`, welcome text |
| `src/reads/*.md` | Short reads |
| `src/demos/*.md` | Demos |
| `src/pages/*.md` | Plain pages, served at `/<file-name>/` (About, The Class, the editing manual) |
| `src/_data/site.json` | Site name, tagline, footer, Start-here intro, menu (`label` + `link`) |
| `src/media/` | Pictures, referenced as `/media/...` |
| `src/files/` | Audio and PDFs, referenced as `/files/...`, copied as-is |
| `src/lists/` | Templates for `/reads/`, `/start-here/`, `/demos/` and the 404 page |
| `src/_includes/` | Layouts and partials |
| `src/assets/site.css` | The stylesheet |
| `src/**/*.11tydata.js` | Layout and URL per folder, so content files need no `layout` or `permalink` |
| `eleventy.config.js` | Collections, topic order, image pipeline, `published` handling |
| `.pages.yml` | Pages CMS screens |

## Content format

Content files hold only the fields below. Never add `layout`, `permalink` or `tags` to them.

**Short read** (`src/reads/<slug>.md`)

```yaml
---
title: "Why colors turn to mud"
summary: "One plain sentence."
level: Beginner            # Beginner | Advanced
topic: Color               # see the topic list below
order: 30                  # position within the topic; steps of 10
image: ""                  # optional, /media/...
published: true
---
Markdown body.
```

Topics, in display order: `Getting started`, `Supplies`, `Planning & composition`, `Color`, `Aerial perspective`, `Techniques`, `Finishing & framing`, `The art business`.

**Demo** (`src/demos/<slug>.md`)

```yaml
---
title: "Academy Street"
summary: "One plain sentence."
cover: /media/demos/academy-street/22-finished.jpg
order: 10
video: ""                  # optional YouTube or Vimeo address
published: true
steps:
  - image: /media/demos/academy-street/01-reference-photo.jpg
    caption: "Plain text, in Rick's words."
    audio: /files/demos/academy-street/04.mp3   # optional
---
Optional introduction in markdown.
```

**Page** (`src/pages/<slug>.md`): `title`, `summary` (optional), `published`, markdown body.

## Rules that must hold

1. **Keep content CMS-friendly.** Any new field, section or page type must also be added to `.pages.yml` with a plain-English label and description, so Rick can edit it in a form. If a feature cannot be edited through the CMS, think again before adding it.
2. **Keep `.pages.yml` and the build in step.** The topic list lives in two places that must match: `TOPICS` in `eleventy.config.js` and the `topic` choices in `.pages.yml`. Changing a topic name also means updating the `topic:` line in every read that uses it.
3. **These are Rick's words.** Keep his voice, humor and opinions. Fix only clear typos. Do not add facts, advice, dates, awards or quotes of your own. Use American spelling (watercolor, color) and "aerial perspective" (his files often say "areal").
4. **Privacy.** The repo is public. Never add phone numbers, email addresses, street addresses, prices paid, or the names of buyers, clients or students. Strip all metadata (EXIF, GPS) from photos. Rick has asked that his editor, the friend who introduced him to his mentor, and the journalist who wrote about him are **not named**; his mentor Marilyn McGee Ingram is named.
5. **Only Rick's own material.** His files include handouts and notes copied from other authors and websites. Those were left out on purpose; do not add them. Link to the source instead.
6. **When unsure whether something should be public, add it with `published: false`.** It then stays out of the site but appears in the CMS for Rick to decide.
7. **Pull before you work.** Rick's CMS saves land on `main` at any time. Run `git pull` first, and never force-push or rewrite history on `main`.
8. **Expect the CMS to reformat front matter.** When a file is saved in Pages CMS, its YAML is rewritten (quotes removed, long strings folded with `>-`). That is harmless; do not "fix" it back, and do not write code that depends on a particular YAML style.
9. **Update the manual.** `src/pages/editing-this-site.md` is Rick's how-to. Any change to what he sees or does in the editor must be reflected there, in the same plain register.

## Things that will trip you up

- **Sub-path.** The site is served under `/rickjonespaintings/`. Write every link and image path from the root (`/about/`, `/media/x.jpg`); the build adds the prefix. Always test with `--pathprefix=/rickjonespaintings/`.
- **Images.** Every `<img>` pointing at `/media/...` is replaced at build time with WebP and JPEG copies at 480, 900 and 1600 px. Originals are never published, so a plain link to a `/media/...` file gives a 404. Downloadable files go in `src/files/`.
- **Missing images do not fail the build** (`failOnError: false`); they show as broken pictures. Check for them after bulk changes.
- **`published: false`** removes the page from the build and from every list. A missing `published` counts as true.
- **Markdown bodies are not templated** (`markdownTemplateEngine: false`), so Nunjucks or Liquid tags inside `.md` files do nothing.
- **Previous/next links on a read** follow the whole reading sequence (topic order, then `order`), so they cross from one topic into the next.
- **Videos are not hosted here.** GitHub rejects files over 100 MB. A demo's `video` field takes a YouTube or Vimeo address.
- **Repo size.** Pictures are stored at a maximum of 1600 px on the long edge (about 60 MB in total at first import). Shrink new bulk imports the same way before adding them.
- **Browser caching.** GitHub Pages lets browsers reuse a page for ten minutes. After a deploy, a hard refresh (Cmd/Ctrl + Shift + R) shows the change.
- **Checking a deploy without the `gh` tool.** The repo is public, so `https://api.github.com/repos/rickjonespaintings/rickjonespaintings/actions/runs` lists the build runs and their results.

## The companion repository

There are two repositories, meant to sit side by side on the same computer:

| Repository | Visibility | What it holds |
| --- | --- | --- |
| `rickjonespaintings/rickjonespaintings` (this one) | Public | The website |
| `rickjonespaintings/website_tools` | **Private** | The scripts that built the content from Rick's original files, crop instructions, uncropped photos, the full project history, and a setup guide for a new computer |

```
<parent>/
    rickjonespaintings/   this repo
    website_tools/        the private tools repo
    source-docs/          Rick's original files; in no repository
```

- **You do not need `website_tools` to change the site's design, templates or text.** Everything the site needs is in this repo.
- **Go to `website_tools` when the task involves Rick's original files:** importing another demo or chapter, re-cropping a photo from the full-size original, or checking what a piece of text was derived from. Its `CLAUDE.md` explains the scripts, `docs/PROJECT-HISTORY.md` records every decision and the open items in detail, and `docs/SETUP.md` covers getting a computer ready.
- **The import scripts can overwrite content in this repo.** `build_reads.py`, and `build_demos.py` without `--images-only`, regenerate `.md` files and would undo edits Rick has made in the CMS. Read the warning in that repo's `CLAUDE.md` first.
- Nothing from `website_tools` or the original files may be copied here unless it meets the rules above.

## Where the content came from

Rick's original files (Word, Publisher, Excel, PowerPoint, Photoshop, photos, audio and video) are a backup of about 10 GB with many duplicate copies. They are kept **outside every repository** and must stay out: they include client lists, letters to buyers and other private paperwork.

The first import (December 2026) produced:

- **77 short reads**, 64 published and 13 held as drafts. Long chapters were split into several reads. The text was assembled from his paragraphs; titles and one-sentence summaries were added.
- **15 demos**, 7 published and 8 held as drafts. The drafts have photos in order but no captions yet: `western-mountain`, `airbrush-cat`, `greenhouse`, `tabby-cat`, `mailbox`, `mabry-mill`, `hwy-109`, `treeline`.
- **About, The Class and the home page**, drawn from the newest version of his resume and his class notes.

Afterwards, at Rick's request, the **finished painting** in each demo was cropped to the painted area (no paper margin, desk, binding or clips). In-progress step photos were left as photographed. Follow the same convention for new demos.

## Open items

- **Videos:** a decision on demo videos is deferred. Many raw clips and a few edited videos exist in the original files.
- **Narration:** only Academy Street's recordings could be matched to steps. Other demos have recordings named by topic that Rick would need to assign.
- **More demos:** several more photo sequences exist in the original files (Dull, Hanes Park, Salem Trees, Service Rd, Tin Top Barn, Horse Barn), and Muddy Creek has written captions without matching photos.
- **Gallery:** there is no gallery of finished paintings yet; titles and photos would have to come from Rick.
- **Class dates:** The Class page ends with a placeholder for dates and sign-up.
- **For Rick to confirm:** titles guessed from folder names ("Yadkin Creek", "Salem Pen Oak"), two pigment codes in his palette that look like slips (kept as he wrote them), and a photo of his fingerprints on the back of a painting that was left out of the Black Bush demo until he approves it.
- **Manual:** it has no screenshots yet, and it was written from `.pages.yml`, not from the live editor, so button names may differ slightly from what Rick sees.
- **Address:** renaming the repo to `rickjonespaintings.github.io`, or adding a custom domain, would give a shorter address. The build needs no code change for either.
