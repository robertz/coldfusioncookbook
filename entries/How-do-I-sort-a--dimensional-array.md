---
title: How do I sort a 2 dimensional array?
date: May 8, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Data Structures
permalink: entries/How-do-I-sort-a--dimensional-array.html
entryid: 87
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I sort a 2 dimensional array?</h3>

<p>
Use <code>arraySort()</code> with a function that compares two rows. Return a negative number if the first row comes first, a positive number if the second does, and 0 if they are equal:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	rows = [["beta", "car"], ["bar", "boat"], ["foo", "bike"], ["alpha", "car"]];
	arraySort(rows, function(a, b) {
		return compareNoCase(a[1], b[1]);
	});
	for (row in rows) {
		writeOutput("#row[1]# #row[2]#&lt;br&gt;");
	}
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	rows = [ [ "beta", "car" ], [ "bar", "boat" ], [ "foo", "bike" ], [ "alpha", "car" ] ];
	rows.sort( ( a, b ) =&gt; compareNoCase( a[ 1 ], b[ 1 ] ) );
	for ( row in rows ) {
		writeOutput( "#row[ 1 ]# #row[ 2 ]#&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">alpha car
bar boat
beta car
foo bike
</code></pre>

<p>
<code>arraySort()</code> changes the array itself. If you still need the old order, sort a copy that you made with <code>duplicate(rows)</code>.
</p>

<p>
To sort by the second column, compare <code>a[2]</code> with <code>b[2]</code>. For numbers, subtract one from the other. The same approach sorts an array of structures: compare <code>a.name</code> with <code>b.name</code>.
</p>

<h4>Older ways</h4>

<p>
Before <code>arraySort()</code> accepted a function, there were two ways to do this. You could copy the array into a query and sort that with a query of queries, or use the function <code>ArraySort2D()</code> by Robert West from <a href="https://cflib.org">cflib.org</a>. Both still work, but they need more code.
</p>
