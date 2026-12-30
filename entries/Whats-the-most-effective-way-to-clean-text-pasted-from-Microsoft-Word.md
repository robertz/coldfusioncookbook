---
title: What's the most effective way to clean text pasted from Microsoft Word?
date: March 21, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Strings
permalink: entries/Whats-the-most-effective-way-to-clean-text-pasted-from-Microsoft-Word.html
entryid: 74
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>What's the most effective way to clean text pasted from Microsoft Word?</h3>

<p>
Word uses curly quotes, long dashes and similar characters. They only turn into garbage when part of an application uses the wrong character set, so the best fix is to use UTF-8 everywhere:
</p>

<ul>
<li>Send pages as UTF-8, with <code>&lt;meta charset="utf-8"&gt;</code> in the head.</li>
<li>Store text in columns that hold Unicode, such as nvarchar in SQL Server.</li>
<li>Save your source files as UTF-8.</li>
</ul>

<p>
If text must go somewhere that only takes plain characters, replace the common ones yourself:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset pasted = chr(8220) &amp; "It" &amp; chr(8217) &amp; "s here" &amp; chr(8221) &amp; " " &amp; chr(8211) &amp; " finally" &amp; chr(8230)&gt;
&lt;cfset special = [chr(8216), chr(8217), chr(8220), chr(8221), chr(8211), chr(8212), chr(8230), chr(160)]&gt;
&lt;cfset plain = ["'", "'", """", """", "-", "-", "...", " "]&gt;
&lt;cfset cleaned = pasted&gt;
&lt;cfloop from="1" to="#arrayLen(special)#" index="i"&gt;
	&lt;cfset cleaned = replace(cleaned, special[i], plain[i], "all")&gt;
&lt;/cfloop&gt;
&lt;cfoutput&gt;#encodeForHTML(cleaned)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	pasted  = char( 8220 ) &amp; "It" &amp; char( 8217 ) &amp; "s here" &amp; char( 8221 ) &amp; " " &amp; char( 8211 ) &amp; " finally" &amp; char( 8230 );
	special = [ 8216, 8217, 8220, 8221, 8211, 8212, 8230, 160 ];
	plain   = [ "'", "'", """", """", "-", "-", "...", " " ];
	cleaned = pasted;
	special.each( ( code, i ) =&gt; {
		cleaned = cleaned.replace( char( code ), plain[ i ], "all" );
	} );
	writeOutput( encodeForHTML( cleaned ) );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print "It's here" - finally...
</p>

<p>
Older versions of this answer suggested the deMoronize function from <a href="https://cflib.org/">CFLib</a>, which does the same job for more characters.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>BoxLang:</b> the function that makes a character from its number is <code>char()</code>. The CFML name <code>chr()</code> works in <code>.cfm</code> files only.</li>
</ul>
