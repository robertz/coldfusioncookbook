---
title: How do I access one row in a query?
date: March 23, 2006
author: Christoph Schmitz
authorwebsite: 
categories:
- Queries
permalink: entries/How-do-I-access-one-row-in-a-query.html
entryid: 32
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I access one row in a query?</h3>

<p>
Put the row number in brackets after the column name. Rows are numbered from 1:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset people = queryNew("name,age", "varchar,integer", [["Rob", 40], ["Ann", 30]])&gt;
&lt;cfoutput&gt;#people.name[2]# is #people.age[2]#.&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	people = queryNew( "name,age", "varchar,integer", [ [ "Rob", 40 ], [ "Ann", 30 ] ] );
	person = people.getRow( 2 );
	writeOutput( "#person.name# is #person.age#." );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print "Ann is 30." The bracket form also works in BoxLang.
</p>

<p>
To get the whole row as a structure in CFML, use <code>queryGetRow(people, 2)</code>. Without a row number, and outside a loop over the query, you get the first row.
</p>

<p>
Check <code>people.recordCount</code> first if the row may not exist.
</p>
