---
title: How do I find the size of a directory?
date: March 31, 2006
author: Jacob Munson
authorwebsite: http://www.techfeed.net/blog/
categories:
- File and Directory Access
permalink: entries/How-do-I-find-the-size-of-a-directory.html
entryid: 79
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I find the size of a directory?</h3>

<p>
List the directory with everything below it, and add up the sizes of the files:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset files = directoryList(expandPath("/pdfs"), true, "query")&gt;
&lt;cfset total = 0&gt;
&lt;cfloop query="files"&gt;
	&lt;cfif files.type eq "File"&gt;
		&lt;cfset total += files.size&gt;
	&lt;/cfif&gt;
&lt;/cfloop&gt;
&lt;cfoutput&gt;#numberFormat(total / 1024 / 1024, ",.00")# MB&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	files = directoryList( expandPath( "/pdfs" ), true, "query" );
	total = 0;
	for ( item in files ) {
		if ( item.type == "File" ) {
			total += item.size;
		}
	}
	writeOutput( numberFormat( total / 1024 / 1024, ",.00" ) &amp; " MB" );
&lt;/bx:script&gt;
</code></pre>

<p>
Pass false instead of true to leave out the subdirectories.
</p>

<p>
This reads every file name each time. For a directory with many thousands of files, store the result and refresh it now and then.
</p>
