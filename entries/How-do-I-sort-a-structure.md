---
title: How do I sort a structure?
date: May 15, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Data Structures
permalink: entries/How-do-I-sort-a-structure.html
entryid: 88
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I sort a structure?</h3>

<p>
A normal structure has no fixed order, so you sort its keys and then use them to read the values. <code>structSort()</code> returns an array of keys, sorted by the values they point to:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset ages = { "Raymond": 9, "Joe": 12, "Jeremy": 10 }&gt;
&lt;cfloop array="#structSort(ages, "numeric", "asc")#" index="name"&gt;
	&lt;cfoutput&gt;#name# is #ages[name]#&lt;br&gt;&lt;/cfoutput&gt;
&lt;/cfloop&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	ages = { Raymond : 9, Joe : 12, Jeremy : 10 };
	for ( name in structSort( ages, "numeric", "asc" ) ) {
		writeOutput( "#name# is #ages[ name ]#&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Both list Raymond, Jeremy and Joe.
</p>

<p>
If the values are structures, name the key to sort by as the fourth argument: <code>structSort(people, "numeric", "asc", "age")</code>.
</p>

<p>
To sort by the keys themselves, take them out and sort them:
</p>

<pre><code class="language-markup">&lt;cfset names = structKeyArray(ages)&gt;
&lt;cfset arraySort(names, "textnocase")&gt;
</code></pre>

<p>
If you want a structure that remembers the order in which you added its keys, create it with <code>structNew("ordered")</code>, or with <code>[:]</code> for short.
</p>
