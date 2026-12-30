---
title: How do I get a listing of just the files or child directories in a directory?
date: September 8, 2006
author: Jacob Munson
authorwebsite: http://www.techfeed.net/blog/
categories:
- File and Directory Access
permalink: entries/How-do-I-get-a-listing-of-just-the-files-or-child-directories-in-a-directory.html
entryid: 110
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I get a listing of just the files or child directories in a directory?</h3>

<p>
<code>directoryList()</code> has a type argument. Use <code>dir</code> for directories or <code>file</code> for files. Named arguments make the call easier to read:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset folders = directoryList(path = expandPath("/fx"), recurse = false, listInfo = "name", type = "dir")&gt;
&lt;cfset files = directoryList(path = expandPath("/fx"), recurse = false, listInfo = "name", type = "file")&gt;
&lt;cfoutput&gt;
Folders: #arrayToList(folders)#&lt;br&gt;
Files: #arrayToList(files)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	folders = directoryList( path = expandPath( "/fx" ), recurse = false, listInfo = "name", type = "dir" );
	files   = directoryList( path = expandPath( "/fx" ), recurse = false, listInfo = "name", type = "file" );
&lt;/bx:script&gt;
&lt;bx:output&gt;
Folders: #folders.toList()#&lt;br&gt;
Files: #files.toList()#
&lt;/bx:output&gt;
</code></pre>

<p>
The tags have a type attribute that does the same:
</p>

<pre><code class="language-markup">&lt;cfdirectory action="list" directory="#expandPath("/fx")#" type="dir" name="folders"&gt;
&lt;cfoutput query="folders"&gt;#folders.name#&lt;br&gt;&lt;/cfoutput&gt;
</code></pre>

<p>
Older code gets the full list and filters it with a query of queries. That is no longer needed.
</p>
