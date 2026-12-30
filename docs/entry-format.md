# Entry format for Adobe ColdFusion, Lucee and BoxLang

Adobe ColdFusion and Lucee both run CFML, so they share one sample. BoxLang has its own syntax, so it gets its own.

## Kept from the original
- File name, `permalink`, `title`, `author`, `authorwebsite`, `date`, `categories` and `entryid`.
- The question, as the first `<h3>`.

## Added to the front matter
- `updated`: the date of the rewrite, such as `December 30, 2026`.
- `tested`: the engine versions the samples ran on, or which parts did not run. It is shown on the page.

## Body
1. The short answer, in one or two paragraphs.
2. `<h4>CFML (Adobe ColdFusion and Lucee)</h4>` and one sample that runs unchanged on both.
3. `<h4>BoxLang</h4>` and a native `.bxm` sample that needs no compatibility module.
4. `<h4>Engine notes</h4>`, only where the engines behave differently or need something installed.

Leave out the CFML or BoxLang section when an engine has nothing to show, and say why in the notes.

## Rules
- Run every sample on all three engines. If one cannot be run, say so in `tested` and check it against the engine's documentation.
- Do not claim a difference between engines that was not seen in a test or found in documentation.
- An entry about something obsolete keeps its URL and says what to use now.
- In a BoxLang template tag, write `gt` and `gte`. A `>` ends the tag early, and the page prints the rest of the condition.
- Link to another entry as `/entries/Name-of-the-entry.html`. The entry page and the feed add the address of the site.
