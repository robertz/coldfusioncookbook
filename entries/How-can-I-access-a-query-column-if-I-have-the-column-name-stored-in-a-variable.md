---
title: How can I access a query column if I have the column name stored in a variable?
date: March 23, 2006
author: Christoph Schmitz
authorwebsite: 
categories:
- Queries
permalink: entries/How-can-I-access-a-query-column-if-I-have-the-column-name-stored-in-a-variable.html
entryid: 33
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I access a query column if I have the column name stored in a variable?</h3>

<p>
Use bracket notation, with the column name first and the row number second. Inside a loop, <code>currentRow</code> is the number of the row you are on:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset people = queryNew("firstname,lastname", "varchar,varchar", [["Ann", "Lee"], ["Bob", "Ray"]])&gt;
&lt;cfset columnName = "lastname"&gt;
&lt;cfoutput query="people"&gt;
	#encodeForHTML(people[columnName][currentRow])#&lt;br&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	people     = queryNew( "firstname,lastname", "varchar,varchar", [ [ "Ann", "Lee" ], [ "Bob", "Ray" ] ] );
	columnName = "lastname";
	for ( person in people ) {
		writeOutput( encodeForHTML( person[ columnName ] ) &amp; "&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Both print Lee and Ray. In a script loop, each row is a structure, so the row number is not needed. That works in CFML too.
</p>

<p>
If the column name comes from the visitor, check that it is a real column first with <code>listFindNoCase(people.columnList, columnName)</code>.
</p>
