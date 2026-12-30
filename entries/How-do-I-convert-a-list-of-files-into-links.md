---
title: How do I convert a list of files into links?
date: January 21, 2007
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- File and Directory Access
permalink: entries/How-do-I-convert-a-list-of-files-into-links.html
entryid: 126
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I convert a list of files into links?</h3>

<p>
Read the names of the files, then print a link for each. The folder must be one that the web server can reach, here /pdfs under the web root:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset files = directoryList(expandPath("/pdfs"), false, "name", "*.pdf", "name asc")&gt;
&lt;cfoutput&gt;
	&lt;cfloop array="#files#" index="fileName"&gt;
		&lt;a href="/pdfs/#replace(encodeForURL(fileName), "+", "%20", "all")#"&gt;#encodeForHTML(fileName)#&lt;/a&gt;&lt;br&gt;
	&lt;/cfloop&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	files = directoryList( expandPath( "/pdfs" ), false, "name", "*.pdf", "name asc" );
	for ( fileName in files ) {
		link = "/pdfs/" &amp; urlEncodedFormat( fileName ).replace( "+", "%20", "all" );
		writeOutput( '&lt;a href="#link#"&gt;#encodeForHTML( fileName )#&lt;/a&gt;&lt;br&gt;' );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The list only contains PDF files. For every file, use <code>"*"</code> in place of <code>"*.pdf"</code>. Be careful with that, because it can show files that you did not mean to publish.
</p>

<p>
The name is encoded in the link, because a file name can contain spaces and characters such as # or ?. A space must become %20 in a path, not a plus sign.
</p>

<p>
If the files are outside the web root, link to a page that <a href="/entries/How-can-I-use-ColdFusion-to-serve-files-that-exist-outside-of-the-web-root.html">sends the file</a>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>BoxLang:</b> <code>encodeForURL()</code> needs the bx-esapi module, so the sample uses <code>urlEncodedFormat()</code>.</li>
</ul>
