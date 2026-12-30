---
title: How do you determine the amount of free space on a volume?
date: March 1, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-do-you-determine-the-amount-of-free-space-on-a-volume.html
entryid: 57
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you determine the amount of free space on a volume?</h3>

<p>
Ask Java. The <code>getUsableSpace()</code> method of a file or folder returns the number of free bytes on its disk, on any operating system:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset disk = createObject("java", "java.io.File").init(expandPath("/"))&gt;
&lt;cfoutput&gt;#numberFormat(disk.getUsableSpace() / 1024 ^ 3, ",.0")# GB free&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	disk = createObject( "java", "java.io.File" ).init( expandPath( "/" ) );
	writeOutput( numberFormat( disk.getUsableSpace() / 1024 ^ 3, ",.0" ) &amp; " GB free" );
&lt;/bx:script&gt;
</code></pre>

<p>
<code>getTotalSpace()</code> returns the size of the whole disk. To look at another disk, use a path on it, such as D:/ on Windows. A path that does not exist gives 0.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion and Lucee:</b> <code>getFreeSpace(path)</code> and <code>getTotalSpace(path)</code> give the same numbers without the Java object. BoxLang does not have them.</li>
</ul>

<p>
The Windows-only answer that used to be here, with a COM object, is no longer needed.
</p>
