---
title: How do I display query results in an N-column table layout?
date: February 22, 2006
author: Erik Goodlad
authorwebsite: http://www.errorik.com/
categories:
- Display and Layout
permalink: entries/How-do-I-display-query-results-in-an-Ncolumn-table-layout.html
entryid: 62
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I display query results in an N-column table layout?</h3>

<p>
Print one box per row and let CSS arrange the boxes in columns:
</p>

<pre><code class="language-markup">&lt;style&gt;
	.columns { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; }
&lt;/style&gt;
</code></pre>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;div class="columns"&gt;
	&lt;cfoutput query="states"&gt;&lt;div&gt;#encodeForHTML(states.stateName)#&lt;/div&gt;&lt;/cfoutput&gt;
&lt;/div&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;div class="columns"&gt;
	&lt;bx:output query="states"&gt;&lt;div&gt;#encodeForHTML( states.stateName )#&lt;/div&gt;&lt;/bx:output&gt;
&lt;/div&gt;
</code></pre>

<p>
There is nothing to count, and a last row that is not full needs no empty cells. To fit as many columns as the screen allows, use <code>repeat(auto-fill, minmax(10rem, 1fr))</code>.
</p>

<h4>With a table</h4>

<p>
In an email, or anywhere else that needs a real table, loop over the rows and cells yourself:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset columnCount = 4&gt;
&lt;table&gt;
	&lt;cfoutput&gt;
	&lt;cfloop from="1" to="#states.recordCount#" step="#columnCount#" index="firstCell"&gt;
		&lt;tr&gt;
			&lt;cfloop from="#firstCell#" to="#firstCell + columnCount - 1#" index="cell"&gt;
				&lt;td&gt;&lt;cfif cell lte states.recordCount&gt;#encodeForHTML(states.stateName[cell])#&lt;/cfif&gt;&lt;/td&gt;
			&lt;/cfloop&gt;
		&lt;/tr&gt;
	&lt;/cfloop&gt;
	&lt;/cfoutput&gt;
&lt;/table&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set columnCount = 4&gt;
&lt;table&gt;
	&lt;bx:output&gt;
	&lt;bx:loop from="1" to="#states.recordCount#" step="#columnCount#" index="firstCell"&gt;
		&lt;tr&gt;
			&lt;bx:loop from="#firstCell#" to="#firstCell + columnCount - 1#" index="cell"&gt;
				&lt;td&gt;&lt;bx:if cell &lt;= states.recordCount&gt;#encodeForHTML( states.stateName[ cell ] )#&lt;/bx:if&gt;&lt;/td&gt;
			&lt;/bx:loop&gt;
		&lt;/tr&gt;
	&lt;/bx:loop&gt;
	&lt;/bx:output&gt;
&lt;/table&gt;
</code></pre>
