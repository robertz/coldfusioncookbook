---
title: How do I find out if a specific file or directory exists on my ColdFusion server?
date: January 26, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-do-I-find-out-if-a-specific-file-or-directory-exists-on-my-ColdFusion-server.html
entryid: 40
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I find out if a specific file or directory exists on my ColdFusion server?</h3>

<p>
Use <code>fileExists()</code> for a file and <code>directoryExists()</code> for a directory:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
File: #fileExists(expandPath("/reports/summary.pdf"))#&lt;br&gt;
Directory: #directoryExists(expandPath("/reports"))#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
File: #fileExists( expandPath( "/reports/summary.pdf" ) )#&lt;br&gt;
Directory: #directoryExists( expandPath( "/reports" ) )#
&lt;/bx:output&gt;
</code></pre>

<p>
To do something with the answer:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset reportFile = expandPath("/reports/summary.pdf")&gt;
&lt;cfif fileExists(reportFile)&gt;
	&lt;a href="/reports/summary.pdf"&gt;Read the report&lt;/a&gt;
&lt;cfelse&gt;
	The report is not ready yet.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	reportFile = expandPath( "/reports/summary.pdf" );
	if ( fileExists( reportFile ) ) {
		writeOutput( '&lt;a href="/reports/summary.pdf"&gt;Read the report&lt;/a&gt;' );
	} else {
		writeOutput( "The report is not ready yet." );
	}
&lt;/bx:script&gt;
</code></pre>

<h4>Good to know</h4>

<p>
Both functions need a full path. <code>expandPath()</code> turns a path in your web site into one, and a full path such as /var/data/summary.pdf can be used as it is.
</p>

<p>
<code>fileExists()</code> is false for a directory, and the other way round. Both are also false if the account that runs the server is not allowed to look there.
</p>

<p>
A file can disappear between the check and the moment you use it. If that matters, put the code that uses the file in a try block as well.
</p>
