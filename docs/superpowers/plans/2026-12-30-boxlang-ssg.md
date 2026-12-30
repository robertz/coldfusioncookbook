# boxlang-ssg Conversion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the ColdFusion Cookbook with boxlang-ssg instead of Eleventy, at the same URLs, with local search and other showcase features.

**Architecture:** Entries stay as Markdown files with migrated front matter. Liquid and Nunjucks templates become `.bxm` layouts, views and pages. Categories become one small file each, grouped through the module's taxonomy support. A BoxLang script, `tests/verify.bxs`, checks the built output.

**Tech Stack:** BoxLang 1.19+, boxlang-ssg 1.2 (with bx-yaml, bx-markdown, bx-jsoup), plain browser JavaScript.

**Spec:** `docs/superpowers/specs/2026-12-30-boxlang-ssg-design.md`

## Global Constraints

- Entry bodies (everything below the front matter) stay byte-identical to `main`.
- Every existing URL keeps its letter case. The only one dropped is `/readme/`.
- No output may reference `googlesyndication`, `google-analytics`, `disqus.com` or `algolia`.
- No Node, npm or `package.json` in the finished repo.
- Do not change boxlang-ssg. Report module bugs instead.
- Never name a BoxLang variable after a scope (`url`, `form`, `session`...). Inside closures, do not use the `arguments` prefix for the outer function's arguments.
- Comments only where the reason is not obvious.
- Encode front matter values in HTML with `htmlEditFormat()`, always inside double-quoted attributes, and in XML with `xmlFormat()`. Do not use `encodeForHTML()`: its output differs when bx-esapi is installed (`Dates&#x2f;Times`), which breaks the checks. `prc.content` and `renderedHtml` are already HTML.
- Run every command from the repo root. Do not push.

## Review Focus

1. A title containing a tag, such as "How can I clear the cache of a recordset created with `<cfquery>`?": the tag must be visible in lists, `<title>`, feed and search results. Today's lists swallow it. (Tasks 2 and 5)
2. Searching for `<cfquery>` or `fileExists()`: must find samples written `<cfquery name=...` and `fileExists( path )`. (Task 5)
3. Markup typed into search or passed in `?searchterms=`: shown as text, never run. (Task 5)
4. A URL that differs only in letter case: works on a Mac, breaks on a Linux host. The check compares directory listings, because `fileExists()` on macOS ignores case. (Task 1)
5. A mistyped category in an entry: the build fails and names the entry and category. (Task 2)

## File Structure

| File | Responsibility |
|---|---|
| `ssg-config.json` | Site configuration |
| `entries/_defaults.yml`, `category/_defaults.yml` | Type and view per folder |
| `category/*.md` (20) | Title and description of each category |
| `_includes/applicationHelper.bxm` | `categoryUrl()`, `plainText()`, `atomDate()` |
| `_includes/layouts/main.bxm` | Page shell |
| `_includes/entry.bxm`, `_includes/category.bxm` | Views |
| `index.bxm`, `categories.bxm`, `faq.bxm`, `submit.bxm`, `search.bxm`, `404.md` | Pages |
| `feed.bxm`, `sitemap.bxm`, `llms.bxm`, `robots.bxm`, `search-index.bxm` | Generated files |
| `js/search.js` | Search in the browser |
| `tests/verify.bxs`, `tests/expected-urls.txt` | Output checks |

---

### Task 1: Content migration and output checks

**Files:**
- Create: `ssg-config.json`, `entries/_defaults.yml`, `category/_defaults.yml`, `category/<slug>.md` (20), `tests/verify.bxs`, `tests/expected-urls.txt`
- Modify: front matter of `entries/*.md` (151)
- Delete: `entries/entries.json`, `_data/categorylist.json`

**Interfaces:**
- Produces: `collections.post` (entries, newest first; each has `title`, `date`, `author`, `authorwebsite`, `categories` as an array, `permalink`, `content`), `collections.category` (`title`, `description`, `permalink`), `collections.taxonomies.categories.byTerm[ slugify( title ) ]`.
- Produces: `boxlang tests/verify.bxs`, which reads `_site/`, prints `FAIL: <reason>` per problem and throws (exit 1) if there are any, else prints `All checks passed`.

- [ ] **Step 1: Write `tests/expected-urls.txt`**, one output path per line: the 151 entry `permalink` values, `category/<slug>.html` for the 20 slugs in `_data/categorylist.json`, then `index.html`, `categories/index.html`, `faq/index.html`, `submit/index.html`, `search/index.html`, `feed.xml`. That is 177 lines.

- [ ] **Step 2: Write `tests/verify.bxs`** with these checks:
  - Every line of `expected-urls.txt` exists. Compare with `find()` (case-sensitive) against names from a recursive `directoryList( "_site" )`, not with `fileExists()`.
  - No `.html`, `.xml`, `.json`, `.txt` or `.js` file in `_site` contains `googlesyndication`, `google-analytics`, `disqus.com` or `algolia`.

- [ ] **Step 3: Write `ssg-config.json`**

```json
{
	"outputDir": "_site",
	"baseUrl": "https://www.coldfusioncookbook.com/",
	"passthru": [ "stylesheets", "images", "js" ],
	"ignore": [ "docs", "tests" ],
	"taxonomies": [ "categories" ],
	"permalinks": { "category": "/:dir/:name.html" },
	"site": {
		"title": "ColdFusion Cookbook",
		"description": "A resource for ColdFusion developers",
		"author": "Raymond Camden"
	}
}
```

- [ ] **Step 4: Confirm the unmigrated entries are skipped.** Run `boxlang module:ssg build && boxlang tests/verify.bxs`. Expected: `FAIL` lines for all 151 entries.

- [ ] **Step 5: Migrate with a one-off script kept outside the repo.**
  - Entry front matter only: `published:` becomes `date:` with the same value. `categories: A,B` becomes a YAML list with `- A` and `- B`, trimmed. Everything else, line endings included, is untouched.
  - `category/<slug>.md`: front matter with `title` and `description` (from `desc`), both as quoted YAML strings, and no body.
  - `entries/_defaults.yml`: `type: post` and `view: entry`. `category/_defaults.yml`: `type: category`.
  - Delete `entries/entries.json` and `_data/categorylist.json`.

- [ ] **Step 6: Prove the bodies are unchanged**

```bash
for f in entries/*.md; do cmp <(git show "main:$f" | awk 'n>1; /^---/{n++}') <(awk 'n>1; /^---/{n++}' "$f") || echo "CHANGED $f"; done; ls entries/*.md | wc -l
```

Expected: no `CHANGED` line, then `151`.

- [ ] **Step 7: Build and verify.** Expected: the only failures left are the six non-entry, non-category paths.

- [ ] **Step 8: Commit** as `Move content to boxlang-ssg front matter`.

---

### Task 2: Layout, entry pages and category pages

**Files:**
- Create: `_includes/applicationHelper.bxm`, `_includes/layouts/main.bxm`, `_includes/entry.bxm`, `_includes/category.bxm`, `categories.bxm`
- Modify: `tests/verify.bxs`
- Delete: `_includes/main.liquid`, `_includes/entry.liquid`, `category.liquid`, `categories.liquid`

**Interfaces:**
- Consumes: the collections from Task 1.
- Produces: `string function categoryUrl( required string term, required array categoryDocs, required string entryFile )`.
- Produces: the `main` layout, used by every page. It reads `prc.title`, `prc.description`, `prc.permalink` and `prc.type`.

- [ ] **Step 1: Add failing checks to `tests/verify.bxs`**
  - `entries/How-can-ColdFusion-cache-a-database-query.html` contains `It was last updated on March 8, 2006.`, `href="/category/Caching.html"` and `Jeremy Petersen`.
  - `entries/How-can-I-clear-the-cache-of-a-recordset-created-with-ltcfquerygt.html` and `category/Caching.html` both contain `created with &lt;cfquery&gt;`.
  - `category/Strings.html` links to 10 entries. The first is `How can I pad a variable with spaces or other characters?`.
  - `category/Dates-Times.html` contains `<h2>Dates/Times</h2>`.
  - `categories/index.html` links to all 20 `/category/<slug>.html` files.
  - `category/index.html` contains `/categories/` (the redirect).

- [ ] **Step 2: Run `boxlang tests/verify.bxs`.** Expected: the new checks fail.

- [ ] **Step 3: Write `categoryUrl()`** in `_includes/applicationHelper.bxm`, inside `<bx:script>`. It returns the `permalink` of the document in `categoryDocs` whose `title` equals `term`. If there is none, it throws type `cookbook.UnknownCategory` with the message `<entryFile>: unknown category [<term>]`.

- [ ] **Step 4: Port `main.liquid` to `_includes/layouts/main.bxm`**, keeping markup, ids, classes and sidebar, with these differences:
  - `<!DOCTYPE html>` is the first output.
  - `<title>` is `prc.title`, or `config.site.title` when empty.
  - Meta description is `prc.description`, or when empty today's text: `ColdFusion Cookbook is a collection of problems and solutions for typical problems you may run across in ColdFusion development.`
  - `#desc` shows the title in `<h2>` and the description in `<p>`, and is empty when `prc.type` is `post`.
  - Nav links go to `/`, `/categories/`, `/faq/` and `/submit/`; the one equal to `prc.permalink` gets class `activenavitab`. The search form's action is `/search/`.
  - Stylesheets and `prism.js` use `assetUrl()`; other internal links use `relUrl()`.
  - The ad block and the analytics script are gone.
  - The footer keeps its credits and adds: `This is a demo built with <a href="https://github.com/robertz/boxlang-ssg">boxlang-ssg</a>. The original site is at <a href="https://www.coldfusioncookbook.com">coldfusioncookbook.com</a>.`

- [ ] **Step 5: Port `entry.liquid` to `_includes/entry.bxm`.** Content, then the author line, with the date as `dateFormat( prc.date, "mmmm d, yyyy" )`, then a Categories heading and links through `categoryUrl( term, collections.category, prc.inFile )`. End with previous/next links, `&larr;` to `prc.previous` (older) and `&rarr;` to `prc.next` (newer), each only when not empty. No comments section.

- [ ] **Step 6: Write `_includes/category.bxm` and `categories.bxm`.** The view has the heading `Questions` and one `<p>` link per entry, sorted by title ignoring case. `categories.bxm` ports `categories.liquid` over `collections.category`, sorted by title ignoring case, with `permalink: /categories/`, `redirectFrom: /category/`, and the old `headertext` as `description`.

- [ ] **Step 7: Build and verify.** Expected: the new checks pass; `index`, `faq`, `submit`, `search` and `feed.xml` are still missing.

- [ ] **Step 8: Check the category guard.** Temporarily change one entry's category to `Nope` and build. Expected: exit 2 and a message containing the entry's path and `unknown category [Nope]`. Restore with `git checkout -- <file>`.

- [ ] **Step 9: Commit** as `Port layout, entry and category templates`.

---

### Task 3: Home, FAQ, submit and 404 pages

**Files:**
- Create: `index.bxm`, `faq.bxm`, `submit.bxm`, `404.md`
- Modify: `tests/verify.bxs`
- Delete: `index.html`, `faq.html`, `submit.html`

**Interfaces:**
- Consumes: the `main` layout and `collections.post`.

- [ ] **Step 1: Add failing checks**
  - `index.html` contains `<b>151</b>`. Its first Recent Entries link is `How do I consume SSL encrypted content with CFHTTP?`, followed by `How do I create RSS feeds?` and `How do I parse RSS feeds?`, with 10 links in total.
  - `faq/index.html` contains no `http://www.coldfusioncookbook.com/submit` and two links to `/submit/` in the FAQ body.
  - `submit/index.html` contains `https://github.com/robertz/coldfusioncookbook` and `date:`, and not `Disqus` or `published:`.
  - `404.html` exists.

- [ ] **Step 2: Run the checks.** Expected: the new ones fail.

- [ ] **Step 3: Write the pages.** Each keeps its current wording and markup, with `headertext` renamed to `description`.
  - `index.bxm`: 10 newest entries, date descending and then title ascending.
  - `faq.bxm`: keep the body outside `<bx:output>`, since its `href="#1"` anchors would be read as expressions. Change only the two submit links.
  - `submit.bxm`: `date` replaces `published`. `categories` is described as a YAML list of existing category titles, linking to `/categories/`. `entryid` becomes "A unique ID. Use the file name from the permalink".
  - `404.md`: title `Page not found`, with links to `/categories/` and `/search/`.

- [ ] **Step 4: Build and verify.** Expected: only `search/index.html` and `feed.xml` are missing.

- [ ] **Step 5: Commit** as `Port home, FAQ and submit pages`.

---

### Task 4: Feed, sitemap, llms.txt and robots.txt

**Files:**
- Create: `feed.bxm`, `sitemap.bxm`, `llms.bxm`, `robots.bxm`
- Modify: `_includes/applicationHelper.bxm`, `tests/verify.bxs`
- Delete: `feed.njk`

**Interfaces:**
- Produces: `string function atomDate( required date value )`, in the format `yyyy-MM-dd'T'HH:mm:ssXXX`.

- [ ] **Step 1: Add failing checks**
  - `feed.xml` and `sitemap.xml` parse with `xmlParse()`.
  - `feed.xml` has 10 `<entry>` elements, the first linking to `https://www.coldfusioncookbook.com/entries/How-Do-I-Consume-SSL-Encrypted-Content-with-CFHTTP.html`. It contains `Raymond Camden` and not `raymondcamden@gmail.com`.
  - `sitemap.xml` has 176 `<url>` elements: 151 entries, 20 categories, and home, categories, FAQ, submit and search. It reads 175 until Task 5 adds the search page.
  - `robots.txt` contains `Sitemap: https://www.coldfusioncookbook.com/sitemap.xml`.
  - `llms.txt` starts with `# ColdFusion Cookbook`.

- [ ] **Step 2: Run the checks.** Expected: the new ones fail.

- [ ] **Step 3: Write the templates**, starting from the files of the same name in `~/.boxlang/modules/boxlang-ssg/starter/`.
  - Feed: the first 10 entries in the same order as the home page. Replace `<summary>` with `<content type="html">` holding `xmlFormat( post.content )`.
  - The others need no change beyond what the checks demand.

- [ ] **Step 4: Build and verify.** Expected: only the search page and the sitemap count fail.

- [ ] **Step 5: Commit** as `Add feed, sitemap, llms.txt and robots.txt`.

---

### Task 5: Local search

**Files:**
- Create: `search-index.bxm`, `search.bxm`, `js/search.js`
- Modify: `_includes/applicationHelper.bxm`, `tests/verify.bxs`
- Delete: `search.html`

**Interfaces:**
- Produces: `string function plainText( required string html )`, which returns `htmlParse( html ).text()` (from bx-jsoup; it strips tags and decodes entities).
- Produces: `/search-index.json`, an array of `{ title, url, categories: [], text }`.
- Produces, in `js/search.js`: a global `function searchEntries( entries, query )` returning the ranked matching entries. It does not touch the DOM.

- [ ] **Step 1: Add failing checks to `tests/verify.bxs`**
  - `search-index.json` parses as JSON with 151 records, each with a non-empty `title`, `url` and `text`.
  - At least one `text` contains `<cfquery`, and none contains `&lt;`.
  - `search/index.html` contains `/js/search.js`.

- [ ] **Step 2: Write a failing test for `searchEntries`** in a scratch folder outside the repo. Node may run it as a development aid; nothing from it is committed.

```js
const vm = require( "vm" ), fs = require( "fs" ), assert = require( "assert" );
const ctx = { document: { addEventListener() {} } };
vm.createContext( ctx );
vm.runInContext( fs.readFileSync( process.argv[ 2 ], "utf8" ), ctx );
const e = ( title, categories, text ) => ( { title, categories, text, url: "/" + title } );
const data = [
	e( "Zebra", [ "Caching" ], "uses <cfquery name=\"q\"> and fileExists( path )" ),
	e( "Cache a query", [ "Queries" ], "nothing" ),
	e( "Another", [ "Email" ], "cache here" ),
	e( "Apple", [ "Email" ], "cache there" )
];
const titles = ( q ) => Array.from( ctx.searchEntries( data, q ), ( r ) => r.title );
assert.deepStrictEqual( titles( "CACHE" ), [ "Cache a query", "Another", "Apple" ] );
assert.deepStrictEqual( titles( "caching" ), [ "Zebra" ] );
assert.deepStrictEqual( titles( "<cfquery>" ), [ "Zebra" ] );
assert.deepStrictEqual( titles( "fileExists()" ), [ "Zebra" ] );
assert.deepStrictEqual( titles( "cache email" ), [ "Another", "Apple" ] );
assert.deepStrictEqual( titles( "cache zebra" ), [] );
assert.deepStrictEqual( titles( "   " ), [] );
assert.deepStrictEqual( titles( "<>" ), [] );
console.log( "ok" );
```

Run: `node <scratch>/search-test.js js/search.js`. Expected: it fails because the file is missing.

- [ ] **Step 3: Implement `searchEntries`.** Lower-case the query and split it on whitespace. From each word strip leading `<` and `/`, trailing `>` and `/`, and a trailing `()`; drop empty words. An entry matches when every word is a substring of its title, any category or its text. Rank 0 when all words are in the title, 1 when all are in the title or categories, otherwise 2. Sort by rank, then title ignoring case. No words means no results.

- [ ] **Step 4: Run the test.** Expected: `ok`.

- [ ] **Step 5: Write the page and the DOM code.**
  - `search-index.bxm`: `permalink: /search-index.json`, `layout: none`, `excludeFromCollections: true`, built from `collections.post` with `jsonSerialize()`.
  - `search.bxm`: keeps today's markup (`#searchField`, `#searchButton`, `#resultsDiv`), title and description. The script tag uses `assetUrl( "/js/search.js" )` and the index address comes from a `data-index` attribute set with `relUrl( "/search-index.json" )`.
  - `js/search.js` runs on `DOMContentLoaded` and does nothing without `#searchField`. It searches on button click, on Enter, and on load when `searchterms` is in the address. The index is fetched once, on the first search.
  - Messages: `Sorry, but there were no matches for this term.`, `There were <n> hit(s) for this term:` above a `<ul>`, and `Sorry, search is not available right now.` when the fetch fails.
  - Build results with `createElement` and `textContent`. No `innerHTML`.

- [ ] **Step 6: Build and verify.** Expected: `All checks passed`.

- [ ] **Step 7: Check in a browser** with `boxlang module:ssg serve`:
  - `/search/?searchterms=cfquery` lists results on load, and the sidebar form lands there.
  - `<cfquery>` lists results. The title "How can I clear the cache of a recordset created with `<cfquery>`?" shows its tag.
  - `<img src=x onerror=alert(1)>`, typed and passed in the address, shows the no-match message and runs nothing.
  - With `/search-index.json` blocked, the "not available" message shows and the button is usable again.

- [ ] **Step 8: Commit** as `Add local search`.

---

### Task 6: Remove Eleventy, document and verify

**Files:**
- Modify: `readme.md`
- Delete: `.eleventy.js`, `package.json`, `package-lock.json`, `copyEntries.js`, `fixCats.js`

- [ ] **Step 1: Delete the files.** Keep `.gitignore` as it is.

- [ ] **Step 2: Rewrite `readme.md`** with:
  - What this is: a boxlang-ssg demo converted from Raymond Camden's ColdFusion Cookbook, linking to both.
  - Install: `install-bx-module boxlang-ssg bx-yaml bx-markdown bx-jsoup`, BoxLang 1.19 or later.
  - Commands: `boxlang module:ssg serve`, `build` and `check`, and `boxlang tests/verify.bxs` after a build.
  - A reminder to change `baseUrl` before publishing elsewhere.
  - "What changed from Eleventy": `published` to `date` and why, category lists and files, template equivalents, search, the removed services, and `/readme/` no longer being a page.

- [ ] **Step 3: Full check**

```bash
boxlang module:ssg check && boxlang tests/verify.bxs
```

Expected: `Checked <n> links in <m> pages`, then `All checks passed`.

- [ ] **Step 4: Re-run the body comparison** from Task 1, Step 6. Expected: no `CHANGED` line, then `151`.

- [ ] **Step 5: Confirm nothing from Eleventy is left**

```bash
git ls-files | grep -E '\.(liquid|njk)$|package|eleventy|copyEntries|fixCats|categorylist|entries\.json'
```

Expected: no output.

- [ ] **Step 6: Compare with the live site in a browser.** Open the home page, `/categories/`, `/category/Dates-Times.html`, one entry and `/search/` on both sites. The only differences are those listed in the spec: ads, comments, footer line, previous/next links, and the order of Recent Entries.

- [ ] **Step 7: Commit** as `Remove Eleventy and document the demo`.
