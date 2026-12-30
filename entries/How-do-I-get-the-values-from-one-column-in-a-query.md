---
title: How do I get the values from one column in a query?
date: March 23, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Queries
permalink: entries/How-do-I-get-the-values-from-one-column-in-a-query.html
entryid: 76
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I get the values from one column in a query?</h3>

<p>
In CFML, <code>valueList()</code> gives you a list and <code>valueArray()</code> gives you an array. In BoxLang, use <code>queryColumnData()</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset people = queryNew("name,age", "varchar,integer", [["Rob", 40], ["Ann", 30]])&gt;
&lt;cfset nameList = valueList(people.name)&gt;
&lt;cfset nameArray = valueArray(people, "name")&gt;
&lt;cfoutput&gt;#nameList# has #arrayLen(nameArray)# names.&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	people    = queryNew( "name,age", "varchar,integer", [ [ "Rob", 40 ], [ "Ann", 30 ] ] );
	nameArray = queryColumnData( people, "name" );
	nameList  = nameArray.toList();
	writeOutput( "#nameList# has #nameArray.len()# names." );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print "Rob,Ann has 2 names."
</p>

<p>
Prefer the array when a value may contain a comma, because a comma inside a value would split it in a list.
</p>

<p>
If you only want the list for the IN clause of a second query, consider a join instead. One query is usually faster than two.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion and Lucee:</b> <code>valueList()</code> takes the column itself, <code>people.name</code>, not a string.</li>
<li><b>BoxLang:</b> <code>valueList()</code> and <code>valueArray()</code> work in <code>.cfm</code> files only.</li>
</ul>
