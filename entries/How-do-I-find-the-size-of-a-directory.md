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
A megabyte is 1024 x 1024 bytes here, as in Windows. macOS and makers of disks count 1,000,000 bytes, as an earlier version of this entry did. A directory of 10,000,000 bytes is 9.54 MB the first way and 10.00 MB the second.
</p>

<p>
You can also let a query of queries do the sum:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset files = directoryList(expandPath("/pdfs"), true, "query")&gt;
&lt;cfquery name="result" dbtype="query"&gt;
	SELECT SUM(size) AS total FROM files WHERE type = 'File'
&lt;/cfquery&gt;
&lt;cfoutput&gt;#val(result.total)# bytes&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	files  = directoryList( expandPath( "/pdfs" ), true, "query" );
	result = queryExecute(
		"SELECT SUM(size) AS total FROM files WHERE type = 'File'",
		{},
		{ dbtype : "query" }
	);
	writeOutput( "#val( result.total )# bytes" );
&lt;/bx:script&gt;
</code></pre>

<h4>Good to know</h4>

<p>
Pass false instead of true to leave out the subdirectories.
</p>

<p>
This reads every file name each time. For a directory with many thousands of files, store the result and refresh it now and then.
</p>
