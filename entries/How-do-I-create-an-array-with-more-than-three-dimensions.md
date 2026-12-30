---
title: How do I create an array with more than three dimensions?
date: May 15, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Data Structures
permalink: entries/How-do-I-create-an-array-with-more-than-three-dimensions.html
entryid: 89
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I create an array with more than three dimensions?</h3>

<p>
Just set the value. All three engines create the missing levels for you, however deep they go:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset grid = []&gt;
&lt;cfset grid[1][1][1][1] = "this is a test"&gt;
&lt;cfoutput&gt;#grid[1][1][1][1]#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set grid = []&gt;
&lt;bx:set grid[ 1 ][ 1 ][ 1 ][ 1 ] = "this is a test"&gt;
&lt;bx:output&gt;#grid[ 1 ][ 1 ][ 1 ][ 1 ]#&lt;/bx:output&gt;
</code></pre>

<p>
<code>arrayNew()</code> with a number of dimensions is no longer needed for this.
</p>

<p>
With this many dimensions, code gets hard to read, because nothing says what each number means. An array of structures is often clearer, for example <code>floors[2].rooms[5].name</code>.
</p>
