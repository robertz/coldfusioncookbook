---
title: How do I get information about a file?
date: July 18, 2008
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-do-I-get-information-about-a-file.html
entryid: 149
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I get information about a file?</h3>

<p>
Use <code>getFileInfo()</code>. It returns a structure with the size, the date of the last change, and whether the file can be read and written:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset info = getFileInfo(expandPath("/fx/notes.txt"))&gt;
&lt;cfoutput&gt;
Name: #info.name#&lt;br&gt;
Size: #info.size# bytes&lt;br&gt;
Changed: #dateFormat(info.lastModified, "yyyy-mm-dd")#&lt;br&gt;
Writable: #info.canWrite#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set info = getFileInfo( expandPath( "/fx/notes.txt" ) )&gt;
&lt;bx:output&gt;
Name: #info.name#&lt;br&gt;
Size: #info.size# bytes&lt;br&gt;
Changed: #dateFormat( info.lastModified, "yyyy-MM-dd" )#&lt;br&gt;
Writable: #info.canWrite#
&lt;/bx:output&gt;
</code></pre>

<p>
The structure also has <code>path</code>, <code>parent</code>, <code>type</code>, <code>canRead</code> and <code>isHidden</code>. Dump it with <code>&lt;cfdump&gt;</code> or <code>&lt;bx:dump&gt;</code> to see everything.
</p>

<p>
The file must exist, or you get an error. Check with <code>fileExists()</code> first if you are not sure.
</p>

<p>
For the width and height of a picture, see <a href="/entries/How-can-I-tell-the-dimensions-of-an-image-in-ColdFusion.html">how to get the dimensions of an image</a>.
</p>
