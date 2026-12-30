---
title: How can I use ColdFusion to serve files that exist outside of the web root?
date: December 3, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-can-I-use-ColdFusion-to-serve-files-that-exist-outside-of-the-web-root.html
entryid: 133
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I use ColdFusion to serve files that exist outside of the web root?</h3>

<p>
Use the content tag with the full path of the file. Your page can then decide who gets the file, which is the main reason to keep files outside the web root:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif not session.loggedIn&gt;
	&lt;cfheader statusCode="403"&gt;
	&lt;cfabort&gt;
&lt;/cfif&gt;
&lt;cfcontent type="application/pdf" file="/var/private/report.pdf"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	if ( !session.loggedIn ) {
		bx:header statusCode="403";
		abort;
	}
	bx:content type="application/pdf" file="/var/private/report.pdf";
&lt;/bx:script&gt;
</code></pre>

<p>
Do not put a file name from the URL straight into the path. With a value such as ../../settings.xml, a visitor could read any file the server can read. Pass an ID instead, and look the path up in a database. If you must use a name, strip any folders from it with <code>getFileFromPath()</code>.
</p>

<p>
Set the type to match the file, because the browser uses it to decide what to do. To make the browser save the file instead of showing it, see <a href="/entries/How-do-I-force-a-file-to-download-instead-of-displaying-inline-in-IE-Firefox-and-other-browsers.html">how to force a download</a>.
</p>
