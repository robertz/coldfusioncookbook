---
title: How do I find a value in a list?
date: January 18, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Data Structures
permalink: entries/How-do-I-find-a-value-in-a-list.html
entryid: 34
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I find a value in a list?</h3>

<p>
Use <code>listFindNoCase()</code>. It returns the position of the item, or 0 if it is not there, so you can use it as a condition:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset names = "Raymond,Jacob,Lynn"&gt;
&lt;cfif listFindNoCase(names, "jacob")&gt;
	Jacob is in the list.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	names = "Raymond,Jacob,Lynn";
	if ( names.listFindNoCase( "jacob" ) ) {
		writeOutput( "Jacob is in the list." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Use <code>listFind()</code> instead when upper and lower case must match.
</p>

<h4>Part of an item</h4>

<p>
<code>listContainsNoCase()</code> finds an item that contains your text, so "Ray" matches "Raymond":
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset names = "Raymond,Jacob,Lynn"&gt;
&lt;cfif listContainsNoCase(names, "ray")&gt;
	There is a Ray in the list.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	names = "Raymond,Jacob,Lynn";
	if ( names.listContainsNoCase( "ray" ) ) {
		writeOutput( "There is a Ray in the list." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
<code>listContains()</code> does the same, but upper and lower case must match. In CFML both return the position. In BoxLang they only return true or false.
</p>

<p>
A partial match is rarely what you want. When you look for an ID, it can be dangerous, because a search for 1 also matches 10.
</p>

<p>
If the items do not use a comma between them, pass the delimiter as the last argument.
</p>
