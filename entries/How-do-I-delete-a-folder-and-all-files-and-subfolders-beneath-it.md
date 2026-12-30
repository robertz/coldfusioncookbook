---
title: How do I delete a folder and all files and subfolders beneath it?
date: April 6, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- File and Directory Access
permalink: entries/How-do-I-delete-a-folder-and-all-files-and-subfolders-beneath-it.html
entryid: 81
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I delete a folder and all files and subfolders beneath it?</h3>

<p>
Use <code>directoryDelete()</code> with true as the second argument. Without it, you get an error if the folder is not empty:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset folder = expandPath("oldreports")&gt;
&lt;cfif directoryExists(folder)&gt;
	&lt;cfset directoryDelete(folder, true)&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	folder = expandPath( "oldreports" );
	if ( directoryExists( folder ) ) {
		directoryDelete( folder, true );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The directory tag does the same in CFML, and older code often uses it:
</p>

<pre><code class="language-markup">&lt;cfset folder = expandPath("oldreports")&gt;
&lt;cfif directoryExists(folder)&gt;
	&lt;cfdirectory action="delete" directory="#folder#" recurse="true"&gt;
&lt;/cfif&gt;
</code></pre>

<p>
There is no recycle bin. The files are gone at once, so be very sure of the path. If part of it comes from a variable, check that the variable is not empty. Otherwise you may delete the parent folder.
</p>
