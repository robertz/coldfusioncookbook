---
title: How do I re-sort a query?
date: March 23, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Queries
permalink: entries/How-do-I-resort-a-query.html
entryid: 75
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I re-sort a query?</h3>

<p>
Sort the query you already have, without going back to the database. <code>querySort()</code> changes the query itself. The function you pass compares two rows:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	people = queryNew("name,age", "varchar,integer", [["Rob", 40], ["Ann", 30], ["Joe", 50]]);
	querySort(people, function(a, b) {
		return compareNoCase(a.name, b.name);
	});
	writeOutput(valueList(people.name));
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	people = queryNew( "name,age", "varchar,integer", [ [ "Rob", 40 ], [ "Ann", 30 ], [ "Joe", 50 ] ] );
	people.sort( ( a, b ) =&gt; compareNoCase( a.name, b.name ) );
	writeOutput( queryColumnData( people, "name" ).toList() );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print Ann,Joe,Rob. To sort by a number, return <code>a.age - b.age</code>.
</p>

<p>
You can also use a query of queries, which makes a new query and leaves the first one alone:
</p>

<pre><code class="language-markup">&lt;cfquery name="byAge" dbtype="query"&gt;
	SELECT name, age
	FROM people
	ORDER BY age DESC
&lt;/cfquery&gt;
</code></pre>

<p>
In BoxLang this is <code>&lt;bx:query&gt;</code>, with the same SQL.
</p>

<p>
If you can change the first query, add ORDER BY there. Databases are very good at sorting.
</p>
