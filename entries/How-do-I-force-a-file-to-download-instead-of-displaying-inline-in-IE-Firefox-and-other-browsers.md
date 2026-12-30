---
title: How do I force a file to download instead of displaying inline in IE, Firefox and other browsers?
date: January 24, 2006
author: Emmet McGovern
authorwebsite: 
categories:
- Display and Layout
permalink: entries/How-do-I-force-a-file-to-download-instead-of-displaying-inline-in-IE-Firefox-and-other-browsers.html
entryid: 39
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I force a file to download instead of displaying inline in IE, Firefox and other browsers?</h3>

<p>
Send a Content-Disposition header that says attachment, and then the file:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfheader name="Content-Disposition" value="attachment; filename=""report.pdf"""&gt;
&lt;cfcontent type="application/pdf" file="/var/private/report.pdf"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	bx:header name="Content-Disposition" value='attachment; filename="report.pdf"';
	bx:content type="application/pdf" file="/var/private/report.pdf";
&lt;/bx:script&gt;
</code></pre>

<p>
The file name in the header is what the browser suggests. It can differ from the name on the server. Keep the quotation marks, because without them a name with a space is cut off.
</p>

<p>
If the name comes from a visitor or a database, remove quotation marks and line breaks from it first.
</p>

<p>
For a file that is already in your web site, you need no code at all. The download attribute does the same:
</p>

<pre><code class="language-markup">&lt;a href="/files/report.pdf" download&gt;Download the report&lt;/a&gt;
</code></pre>

<p>
Do not take the path of the file from the URL. See <a href="/entries/How-can-I-use-ColdFusion-to-serve-files-that-exist-outside-of-the-web-root.html">how to serve files from outside the web root</a> for a safe way to do it.
</p>
