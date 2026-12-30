# ColdFusion Cookbook on boxlang-ssg: design

Date: 2026-12-30. Branch: `feature/boxlang-ssg`.

## Intent

Convert the ColdFusion Cookbook from Eleventy to [boxlang-ssg](https://github.com/robertz/boxlang-ssg) 1.2 as a showcase for the generator: a real, 151-entry Eleventy site moved over without breaking its URLs, with a few features the original does not have.

This repo is a fork of `cfjedimaster/coldfusioncookbook`. The result is a demo; it is not deployed to production and not proposed upstream.

## Goals

- The site builds with `boxlang module:ssg build` and previews with `boxlang module:ssg serve`. No Node.
- Every page URL on today's site exists in the output, with the same letter case. The one exception is `/readme/`, which Eleventy publishes from `readme.md` by accident; boxlang-ssg skips it, and the readme mentions the difference.
- Pages look the same as today, apart from the additions and removals listed here.
- Search works with no external service.
- `boxlang module:ssg check` exits 0.

## Non-goals

- Production hosting, a deploy pipeline or CI.
- Changes to boxlang-ssg itself. If the port exposes a bug, report it rather than patching around it in the module.
- Correcting, modernising or converting entry bodies.
- A redesign.

## Anti-goals

- Sending anything to Raymond Camden's ads, analytics, Disqus or Algolia accounts.
- Losing credit for Raymond, the entry authors or the designers.
- Changed code samples in entries.

## Approaches considered

1. **Straight port.** Page-for-page match. Least work, but shows little of the module and leaves the site without search.
2. **Port plus showcase (chosen).** The same look and URLs, plus local search and other module features. Proves a migration without broken links and gives people a reason to try the module.
3. **Full rebuild.** New design and entries rewritten as Markdown. Mostly content editing, with a risk of damaging code samples.

## What the trial build showed

A throwaway build outside the repo established:

- With `published: June 30, 2013` in front matter, boxlang-ssg builds 0 entries: `published` is its draft switch and the value is not true. Renaming the key to `date` builds all 151 at their existing permalinks.
- `date: March 8, 2006` style values parse correctly, so the values need no reformatting.
- Entry bodies come through intact. In two entries (`How-can-I-pad-a-variable-...` and `You-need-to-test-a-string-...`) a stray `<p></code></pre></p>` appears, and in `How-do-I-sort-a--dimensional-array` a line starting `2)` becomes a numbered list. The live Eleventy site does the same, so all three are left alone.
- The category layout below produces the 20 existing category URLs, and `check` passes.
- A full-text search index is about 210 KB, 60 KB compressed.

## Design

### Configuration (`ssg-config.json`)

- `outputDir`: `_site`
- `passthru`: `stylesheets`, `images`, `js`
- `ignore`: `docs` (so these documents are not published)
- `taxonomies`: `["categories"]`
- `permalinks`: `{ "category": "/:dir/:name.html" }`
- `baseUrl`: `https://www.coldfusioncookbook.com/`, so feed and sitemap URLs match the original site. Anyone publishing the demo elsewhere changes this.
- `site`: `title` "ColdFusion Cookbook", `description` "A resource for ColdFusion developers", `author` "Raymond Camden"

### Entries

- Files stay at `entries/*.md`. Bodies are not touched.
- In front matter, `published:` becomes `date:` with the same value.
- `categories:` becomes a YAML list. `Strings,Lists` becomes two items. Values are unchanged.
- `permalink`, `author`, `authorwebsite`, `entryid` and `title` are unchanged. `entryid` was for Disqus and is no longer read; it stays as source data.
- `entries/entries.json` is replaced by `entries/_defaults.yml`: `type: post`, `view: entry`. `type: post` gives newest-first sorting and previous/next links.
- The edit is done once by a script that is not committed.

### Categories

- One file per category, `category/<existing slug>.md`, holding only `title` and `description`, taken from `_data/categorylist.json`. `_data/categorylist.json` is then deleted, so each category is described in one place.
- `category/_defaults.yml` sets `type: category`, which selects the `_includes/category.bxm` view and the permalink pattern. File names keep their letter case, so URLs do too (`/category/Dates-Times.html`).
- The view lists `collections.taxonomies.categories.byTerm[ slugify( prc.title ) ]`, sorted by title as today.
- An entry links to its categories through `collections.category`, matching on title. A category with no matching file fails the build with a message naming the entry and the category. Today that is only a console message.

### Templates

| Now | Becomes |
|---|---|
| `_includes/main.liquid` | `_includes/layouts/main.bxm` |
| `_includes/entry.liquid` | `_includes/entry.bxm` |
| `category.liquid` | `_includes/category.bxm` and `category/*.md` |
| `categories.liquid` | `categories.bxm` at `/categories/` |
| `index.html` | `index.bxm` at `/` |
| `faq.html` | `faq.bxm` at `/faq/` |
| `submit.html` | `submit.bxm` at `/submit/` |
| `search.html` | `search.bxm` at `/search/` |
| `feed.njk` | `feed.bxm` at `/feed.xml` |

- `headertext` becomes the standard `description` key. The layout shows it in the header area and uses it for the page's meta description, falling back to today's site description.
- The header area stays empty on entry pages, and the active navigation tab is chosen by URL, as today.
- Entry pages show the author link and "It was last updated on March 8, 2006."
- The home page shows the entry count and the 10 newest entries. Today's list is alphabetical by accident; this one is by date. Ties break by title so builds are repeatable.
- The feed keeps its URL and full-content entries, and carries the 10 newest entries (today: 3, alphabetical). The author's email address is dropped; the name stays.
- Site stylesheets and scripts are linked with `assetUrl()`.

### Added

- **Search.** `search-index.bxm` writes `/search-index.json`: `title`, `url`, `categories` and plain `text` for each entry, with HTML tags stripped and entities decoded so that a search for `<cfquery>` or `cfquery` finds code samples. `js/search.js`, plain JavaScript, loads it on the search page only.
  - Every word must match, ignoring case, in the title, categories or text. Title matches rank first, then category, then text; ties sort by title.
  - Results show the linked title. `/search?searchterms=...` keeps working, so the sidebar form is unchanged. The page also searches on Enter, and shows today's "no matches" message, or an error message if the index fails to load.
  - User input and entry text are inserted as text, never as HTML.
- **Previous/next links** at the bottom of each entry, from `prc.previous` and `prc.next`.
- **`404.md`**, **`sitemap.bxm`**, **`llms.bxm`** and **`robots.bxm`**, based on the module's starter.
- **One redirect**, `/category/` to `/categories/`, using `redirectFrom`.

### Removed

- Google ads, Google Analytics, the Disqus embed with its "Comments" heading, and Algolia.
- `.eleventy.js`, `package.json`, `package-lock.json`, all `.liquid` and `.njk` files, `copyEntries.js` and `fixCats.js`.
- `node_modules/` stays in `.gitignore`.

### Text changes

- The footer keeps today's credits and adds a line: this is a demo built with boxlang-ssg, linking to the module and to the original site.
- `submit.bxm` documents the new front matter (`date`, a `categories` list, no Disqus wording for `entryid`) and links to `robertz/coldfusioncookbook`, because entries in this format would not work in the original repo.
- `faq.bxm` keeps its wording. Its two absolute links to the submit page (`http://www.coldfusioncookbook.com/submit.html` and `http://www.coldfusioncookbook.com/submit`) become `/submit/`.
- `readme.md` says what the demo is, how to install the modules, and how to build, serve and check, with a short "What changed from Eleventy" section for people planning a similar move.

## Verification

- Before removing anything, record the list of URLs from today's site: 151 entries, 20 categories, `/`, `/categories/`, `/faq/`, `/submit/`, `/search/`, `/feed.xml`. After the build, every one has an output file with the same letter case.
- Entry bodies are identical to `main` below the front matter. This is checked with a diff, not by eye.
- `boxlang module:ssg check` exits 0.
- No output file contains `googlesyndication`, `google-analytics`, `disqus.com` or `algolia`.
- `/feed.xml` and `/sitemap.xml` parse as XML and `/search-index.json` parses as JSON with 151 records.
- In a browser: the home page, an entry, a category and the search page look like the live site apart from the listed changes. Searches are tried with a common word, two words, `<cfquery>`, no match, and markup such as `<img src=x onerror=alert(1)>`.

## Left to the builder

- Exact markup of the previous/next links and the footer line, within the existing styles.
- Whether shared template code goes in `_includes/applicationHelper.bxm`.
- Order of the work and commit boundaries.
