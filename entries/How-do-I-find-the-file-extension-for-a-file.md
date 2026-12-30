---
title: How do I find the file extension for a file?
date: July 21, 2008
author: Stefan le Roux
authorwebsite: http://www.coldfury.us
categories:
- File and Directory Access
permalink: entries/How-do-I-find-the-file-extension-for-a-file.html
entryid: 151
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I find the file extension for a file?</h3>

<p>
Treat the name as a list with a full stop as the delimiter, and take the last item:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset fileName = "Report.final.PDF"&gt;
&lt;cfset extension = lCase(listLast(fileName, "."))&gt;
&lt;cfoutput&gt;#extension#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	fileName  = "Report.final.PDF";
	extension = fileName.listLast( "." ).lCase();
	writeOutput( extension );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print pdf. <code>lCase()</code> turns PDF into pdf, so that you can compare it with a list of extensions. Leave it out if you need the extension as it was written.
</p>

<p>
A name without a full stop, such as README, comes back whole, so check for that with <code>find(".", fileName)</code> if it can happen.
</p>

<p>
The extension is only part of the name. It does not prove what is in the file. For a file that a visitor uploads, <code>fileGetMimeType()</code> looks at the content as well.
</p>
