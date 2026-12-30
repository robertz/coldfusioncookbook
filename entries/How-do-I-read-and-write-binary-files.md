---
title: How do I read and write binary files?
date: February 2, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-do-I-read-and-write-binary-files.html
entryid: 50
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I read and write binary files?</h3>

<p>
Use <code>fileReadBinary()</code> to read, and <code>fileWrite()</code> to write. If you give <code>fileWrite()</code> binary data, it writes a binary file:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset imageData = fileReadBinary(expandPath("photo.jpg"))&gt;
&lt;cfset fileWrite(expandPath("copy.jpg"), imageData)&gt;
&lt;cfoutput&gt;#arrayLen(imageData)# bytes&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	imageData = fileReadBinary( expandPath( "photo.jpg" ) );
	fileWrite( expandPath( "copy.jpg" ), imageData );
	writeOutput( "#imageData.len()# bytes" );
&lt;/bx:script&gt;
</code></pre>

<p>
To send binary data as text, for example in JSON, turn it into Base64. <code>binaryEncode()</code> does that and <code>binaryDecode()</code> turns it back:
</p>

<pre><code class="language-markup">&lt;cfset encoded = binaryEncode(imageData, "base64")&gt;
&lt;cfset decoded = binaryDecode(encoded, "base64")&gt;
&lt;cfoutput&gt;#arrayLen(decoded)# bytes&lt;/cfoutput&gt;
</code></pre>

<p>
Base64 text is about a third larger than the data itself.
</p>

<p>
If you only want to copy a file, use <code>fileCopy()</code>. If you want to send one to the browser, use <a href="/entries/How-can-I-use-ColdFusion-to-serve-files-that-exist-outside-of-the-web-root.html">the content tag</a>. Neither loads the file into a variable.
</p>
