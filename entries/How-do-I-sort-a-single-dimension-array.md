---
title: How do I sort a single dimension array?
date: May 8, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Data Structures
permalink: entries/How-do-I-sort-a-single-dimension-array.html
entryid: 86
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I sort a single dimension array?</h3>

<p>
Use <code>arraySort()</code>. It changes the array itself, so do not assign the result back to your variable:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset words = ["beta", "bar", "Foo", "alpha"]&gt;
&lt;cfset arraySort(words, "textnocase")&gt;
&lt;cfoutput&gt;#arrayToList(words)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	words = [ "beta", "bar", "Foo", "alpha" ];
	words.sort( "textnocase" );
	writeOutput( words.toList() );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print alpha,bar,beta,Foo.
</p>

<p>
The second argument is the type of sort: <code>textnocase</code> ignores case, <code>text</code> puts capital letters first, and <code>numeric</code> sorts numbers. Add <code>"desc"</code> as the third argument to reverse the order.
</p>
