---
title: How can I prevent empty query values from creating empty table cells?
date: May 23, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Strings
permalink: entries/How-can-I-prevent-empty-query-values-from-creating-empty-table-cells.html
entryid: 93
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I prevent empty query values from creating empty table cells?</h3>

<p>
You no longer need to do anything. Current browsers draw the borders of an empty table cell in the same way as any other cell. The old advice to put a non-breaking space in every empty cell dates from browsers that left the borders out.
</p>

<p>
It is often still useful to show the reader that a value is missing. Print a dash or a short label when the value is empty:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset people = queryNew("name,phone", "varchar,varchar", [
	["Ann", "555-0100"],
	["Bob", ""]
])&gt;
&lt;table&gt;
	&lt;cfoutput query="people"&gt;
		&lt;tr&gt;
			&lt;td&gt;#encodeForHTML(name)#&lt;/td&gt;
			&lt;td&gt;#len(trim(phone)) ? encodeForHTML(phone) : "&amp;ndash;"#&lt;/td&gt;
		&lt;/tr&gt;
	&lt;/cfoutput&gt;
&lt;/table&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set people = queryNew( "name,phone", "varchar,varchar", [
	[ "Ann", "555-0100" ],
	[ "Bob", "" ]
] )&gt;
&lt;table&gt;
	&lt;bx:output query="people"&gt;
		&lt;tr&gt;
			&lt;td&gt;#encodeForHTML( name )#&lt;/td&gt;
			&lt;td&gt;#len( trim( phone ) ) ? encodeForHTML( phone ) : "&amp;ndash;"#&lt;/td&gt;
		&lt;/tr&gt;
	&lt;/bx:output&gt;
&lt;/table&gt;
</code></pre>

<p>
If you do want the borders of empty cells hidden, the CSS rule <code>empty-cells: hide</code> does that for tables with separate borders.
</p>
