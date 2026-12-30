---
title: How do I create a query by hand?
date: August 14, 2008
author: Stefan le Roux
authorwebsite: http://www.coldfury.us
categories:
- Database / SQL
permalink: entries/How-do-I-create-a-query-by-hand.html
entryid: 153
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I create a query by hand?</h3>

<p>
Use <code>queryNew()</code> with the column names, their types and the rows. This is handy for testing, or for passing your own data to code that expects a query:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset people = queryNew("id,name,joined", "integer,varchar,date", [
	[1, "Ann", createDate(2026, 1, 15)],
	[2, "Bob", createDate(2026, 2, 20)]
])&gt;
&lt;cfset queryAddRow(people, { id: 3, name: "Cat", joined: createDate(2026, 3, 5) })&gt;
&lt;cfoutput query="people"&gt;#id# #name#&lt;br&gt;&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	people = queryNew( "id,name,joined", "integer,varchar,date", [
		[ 1, "Ann", createDate( 2026, 1, 15 ) ],
		[ 2, "Bob", createDate( 2026, 2, 20 ) ]
	] );
	people.addRow( { id : 3, name : "Cat", joined : createDate( 2026, 3, 5 ) } );
	for ( person in people ) {
		writeOutput( "#person.id# #person.name#&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Always give the types. Without them the engine has to guess, and sorting or comparing in a query of queries can go wrong, for example by putting 10 before 9.
</p>

<p>
Older code fills a query one cell at a time with <code>queryAddRow()</code> and <code>querySetCell()</code>. That still works in all three engines.
</p>
