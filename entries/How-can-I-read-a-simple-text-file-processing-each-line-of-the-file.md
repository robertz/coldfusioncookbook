---
title: How can I read a simple text file, processing each line of the file?
date: July 1, 2008
author: Hal Helms
authorwebsite: http://halhelms.com/
categories:
- File and Directory Access
permalink: entries/How-can-I-read-a-simple-text-file-processing-each-line-of-the-file.html
entryid: 60
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I read a simple text file, processing each line of the file?</h3>

<p>
Give the loop tag a file. It reads one line at a time, so even a very large file does not fill the memory:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfloop file="#expandPath("notes.txt")#" index="line"&gt;
	&lt;cfoutput&gt;#encodeForHTML(line)#&lt;br&gt;&lt;/cfoutput&gt;
&lt;/cfloop&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:loop file="#expandPath( "notes.txt" )#" index="line"&gt;
	&lt;bx:output&gt;#encodeForHTML( line )#&lt;br&gt;&lt;/bx:output&gt;
&lt;/bx:loop&gt;
</code></pre>

<p>
In script, open the file and read until the end. This works in CFML and BoxLang:
</p>

<pre><code class="language-markup">&lt;cfscript&gt;
	notes = fileOpen(expandPath("notes.txt"), "read", "utf-8");
	try {
		while (!fileIsEOF(notes)) {
			writeOutput(encodeForHTML(fileReadLine(notes)) &amp; "&lt;br&gt;");
		}
	} finally {
		fileClose(notes);
	}
&lt;/cfscript&gt;
</code></pre>

<p>
The <code>finally</code> block closes the file even if something goes wrong halfway. An open file can be locked for other programs.
</p>

<p>
For a small file, <code>fileRead()</code> gives you the whole text at once.
</p>
