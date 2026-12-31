## ColdFusion Cookbook, built with BoxLang

This is a demo of [boxlang-ssg](https://github.com/robertz/boxlang-ssg), a static site generator for [BoxLang](https://boxlang.io). It takes Raymond Camden's [ColdFusion Cookbook](https://www.coldfusioncookbook.com) ([source](https://github.com/cfjedimaster/coldfusioncookbook)), a 151-entry Eleventy site, and builds it with boxlang-ssg at the same URLs.

### Build it

You need BoxLang 1.19 or later and these modules:

```sh
install-bx-module boxlang-ssg bx-yaml bx-markdown bx-jsoup
```

Then, from this folder:

| Command | What it does |
|---|---|
| `boxlang module:ssg serve` | Previews the site at <http://localhost:8080/> and rebuilds on changes |
| `boxlang module:ssg build` | Writes the site to `_site/` |
| `boxlang module:ssg check` | Builds, then reports broken internal links |
| `boxlang tests/verify.bxs` | After a build, checks that every original URL still exists, along with the feed, search index and page content |

The search tests run in a browser: serve this folder with any static web server and open `tests/search.html`. The page lists each case, and its title says whether all passed.

`baseUrl` in `ssg-config.json` is the original site's address. Change it before publishing this anywhere else, or the feed and sitemap will point at the original.

### What changed from Eleventy

- **Dates.** Entries used `published: March 8, 2006`. In boxlang-ssg `published` is a true/false draft switch, so every entry was skipped until the key became `date`. The values did not change.
- **Categories.** The comma-separated `categories` value became a YAML list, grouped by the `taxonomies` setting. Each category has a file in `category/` with its title and description. The file name keeps the old URL, letter case included, through the `permalinks` setting. An entry with an unknown category fails the build.
- **Folder defaults.** `entries/entries.json` became `entries/_defaults.yml`.
- **Templates.**

  | Eleventy | boxlang-ssg |
  |---|---|
  | `_includes/main.liquid` | `_includes/layouts/main.bxm` |
  | `_includes/entry.liquid` | `_includes/entry.bxm` |
  | `category.liquid` (pagination) | `_includes/category.bxm` and `category/*.md` |
  | `categories.liquid`, `index.html`, `faq.html`, `submit.html`, `search.html` | `.bxm` files of the same name |
  | `feed.njk` and the RSS plugin | `feed.bxm` |
  | Filters in `.eleventy.js` | Functions in `_includes/applicationHelper.bxm` |

- **Search.** Algolia is replaced by `search-index.bxm`, which writes a JSON index at build time, and `js/search.js`, which searches it in the browser.
- **Recent entries.** The home page and feed list the newest entries. They used to be alphabetical.
- **Added.** Previous and next links, a 404 page, a sitemap, `llms.txt` and `robots.txt`.
- **Removed.** Ads, analytics and Disqus comments, because this demo should not report to the original site's accounts. Eleventy also published this readme at `/readme/`; boxlang-ssg skips it.

The entries were first ported with their text unchanged, then rewritten in December 2026 for Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. Each entry keeps its URL, question and author, and says what its samples were tested on. The format is described in [docs/entry-format.md](docs/entry-format.md).
