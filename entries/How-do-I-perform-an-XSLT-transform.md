---
title: How do I perform an XSLT transform?
date: June 13, 2006
author: Bif
authorwebsite: http://www.biff.org
categories:
- XML
permalink: entries/How-do-I-perform-an-XSLT-transform.html
entryid: 102
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I perform an XSLT transform?</h3>

<p>
Read both files and pass their contents to <code>xmlTransform()</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset people = fileRead(expandPath("people.xml"), "utf-8")&gt;
&lt;cfset stylesheet = fileRead(expandPath("people.xsl"), "utf-8")&gt;
&lt;cfoutput&gt;#xmlTransform(people, stylesheet)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	people     = fileRead( expandPath( "people.xml" ), "utf-8" );
	stylesheet = fileRead( expandPath( "people.xsl" ), "utf-8" );
	writeOutput( xmlTransform( people, stylesheet ) );
&lt;/bx:script&gt;
</code></pre>

<p>
With this people.xml:
</p>

<pre><code class="language-markup">&lt;people&gt;
	&lt;person&gt;Ann&lt;/person&gt;
	&lt;person&gt;Bob&lt;/person&gt;
&lt;/people&gt;
</code></pre>

<p>
and this people.xsl:
</p>

<pre><code class="language-markup">&lt;xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"&gt;
	&lt;xsl:output method="html"/&gt;
	&lt;xsl:template match="/people"&gt;
		&lt;ul&gt;
			&lt;xsl:for-each select="person"&gt;
				&lt;li&gt;&lt;xsl:value-of select="."/&gt;&lt;/li&gt;
			&lt;/xsl:for-each&gt;
		&lt;/ul&gt;
	&lt;/xsl:template&gt;
&lt;/xsl:stylesheet&gt;
</code></pre>

<p>
you get a list with two names.
</p>

<p>
To pass values to the style sheet, add a structure as the third argument, and declare each one in the style sheet with <code>&lt;xsl:param&gt;</code>.
</p>

<p>
Only XSLT 1.0 is supported by the processor that comes with the engines. For newer versions, use a Java library such as Saxon.
</p>

<p>
Never use a style sheet that comes from a visitor. XSLT can read files and call other servers.
</p>

<p>
If the output is only a small list, it is often simpler to read the XML with <code>xmlParse()</code> and loop over it in your own code.
</p>
