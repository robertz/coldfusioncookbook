---
title: How can ColdFusion work with ZIP and JAR files?
date: December 12, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-can-ColdFusion-work-with-ZIP-and-JAR-files.html
entryid: 137
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can ColdFusion work with ZIP and JAR files?</h3>

<p>
Use the zip tag. A JAR file is a ZIP file with another extension, so it works for both.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset archive = expandPath("backup.zip")&gt;
&lt;cfset target = expandPath("restored")&gt;
&lt;cfif not directoryExists(target)&gt;
	&lt;cfset directoryCreate(target)&gt;
&lt;/cfif&gt;

&lt;cfzip action="zip" file="#archive#" source="#expandPath("report.txt")#" overwrite="true"&gt;
&lt;cfzip action="list" file="#archive#" name="contents"&gt;
&lt;cfzip action="unzip" file="#archive#" destination="#target#" overwrite="true" storePath="false"&gt;

&lt;cfoutput query="contents"&gt;#contents.name#&lt;br&gt;&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	archive = expandPath( "backup.zip" );

	bx:zip action="zip" file=archive source=expandPath( "report.txt" ) overwrite="true";
	bx:zip action="list" file=archive result="contents";
	bx:zip action="unzip" file=archive destination=expandPath( "restored" ) overwrite="true";

	for ( item in contents ) {
		writeOutput( item.fullPath &amp; "&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The other actions are <code>read</code> and <code>readBinary</code>, which put one file from the archive into a variable, and <code>delete</code>, which removes files from it.
</p>

<p>
To add files from several places to an archive, put a <code>&lt;cfzipparam&gt;</code> for each inside the tag:
</p>

<pre><code class="language-markup">&lt;cfzip action="zip" file="#archive#"&gt;
	&lt;cfzipparam source="#expandPath("reports")#" recurse="true" filter="*.pdf"&gt;
	&lt;cfzipparam source="#expandPath("readme.txt")#"&gt;
&lt;/cfzip&gt;
</code></pre>

<p>
Files that are already in the archive stay there. With <code>overwrite="true"</code>, as in the first sample, you start with an empty archive instead.
</p>

<p>
Be careful with archives that visitors upload. File names inside them can point outside the folder you extract to, and a small archive can unpack to an enormous size. List the contents and check them first.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> <code>&lt;cfzip&gt;</code> needs the zip package. If it is missing, install it with the ColdFusion package manager: <code>cfpm install zip</code>. The folder you unzip to must exist already, or you get an error.</li>
<li><b>BoxLang:</b> 1.20 gives an error if the archive exists already and <code>overwrite</code> is not true, so you cannot add to it this way.</li>
<li><b>BoxLang:</b> the list is an array of structures, and goes into the variable named by <code>result</code>. In CFML it is a query, and the attribute is <code>name</code>.</li>
</ul>
