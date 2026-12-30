---
title: How do you highlight searched words in results?
date: June 30, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Strings
- Full-Text Searching
permalink: entries/How-do-you-highlight-searched-words-in-results.html
entryid: 92
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you highlight searched words in results?</h3>

<p>
Escape the text first, then wrap each match in a <code>&lt;mark&gt;</code> tag, which browsers show with a yellow background. The \1 in the replacement puts back the word as it was written, so its upper and lower case letters stay the same.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset content = "This is My text, and my words."&gt;
&lt;cfset searchFor = "my"&gt;
&lt;cfset safeText = encodeForHTML(content)&gt;
&lt;cfset pattern = "(" &amp; replace(encodeForHTML(searchFor), ".", "[.]", "all") &amp; ")"&gt;
&lt;cfoutput&gt;#reReplaceNoCase(safeText, pattern, "&lt;mark&gt;\1&lt;/mark&gt;", "all")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	content   = "This is My text, and my words.";
	searchFor = "my";
	safeText  = encodeForHTML( content );
	pattern   = "(" &amp; encodeForHTML( searchFor ).reReplace( "([^A-Za-z0-9 ])", "\\\1", "all" ) &amp; ")";
	writeOutput( safeText.reReplaceNoCase( pattern, "&lt;mark&gt;\1&lt;/mark&gt;", "all" ) );
&lt;/bx:script&gt;
</code></pre>

<p>
The pattern line makes sure that punctuation, as in a search for "c++", is not read as part of the regular expression. In CFML, <code>encodeForHTML()</code> already turns most punctuation into codes, so only the full stop needs help. BoxLang leaves punctuation alone, so each character gets a backslash. A very short search word can still match inside an escaped character such as <code>&amp;amp;</code>, so do not highlight searches of one or two letters.
</p>

<p>
If you use full-text search, <code>&lt;cfsearch&gt;</code> can return a context column with the matches already highlighted. See its contextPassages, contextHighlightBegin and contextHighlightEnd attributes.
</p>
