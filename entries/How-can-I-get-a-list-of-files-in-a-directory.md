---
title: How can I get a list of files in a directory?
date: February 28, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-can-I-get-a-list-of-files-in-a-directory.html
entryid: 66
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I get a list of files in a directory?</h3>

<p>
Use <code>directoryList()</code>. The second argument says whether to include subdirectories, and the third says what you want back: <code>name</code>, <code>path</code> or <code>query</code>.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset files = directoryList(expandPath("."), false, "name", "*.txt")&gt;
&lt;cfoutput&gt;
	&lt;cfloop array="#files#" index="fileName"&gt;#encodeForHTML(fileName)#&lt;br&gt;&lt;/cfloop&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	files = directoryList( expandPath( "." ), false, "name", "*.txt" );
	for ( fileName in files ) {
		writeOutput( encodeForHTML( fileName ) &amp; "&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The fourth argument is a filter. Separate several patterns with a bar, such as "*.jpg|*.png". Leave it out to get everything, which includes the names of subdirectories. <a href="/entries/How-do-I-get-a-listing-of-just-the-files-or-child-directories-in-a-directory.html">Another entry</a> shows how to get only files or only directories.
</p>

<p>
With <code>query</code> you also get the size, type and date of each file. The <code>&lt;cfdirectory&gt;</code> and <code>&lt;bx:directory&gt;</code> tags do the same job.
</p>
