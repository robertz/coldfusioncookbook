---
title: How do I find a value in an array?
date: January 18, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Data Structures
permalink: entries/How-do-I-find-a-value-in-an-array.html
entryid: 35
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I find a value in an array?</h3>

<p>
Use <code>arrayFind()</code>, or <code>arrayFindNoCase()</code> to ignore upper and lower case. Both return the position of the first match, or 0 if there is none:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset names = ["Ann", "Bob", "Cat"]&gt;
&lt;cfif arrayFindNoCase(names, "bob")&gt;
	Bob is in the array.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	names = [ "Ann", "Bob", "Cat" ];
	if ( names.findNoCase( "bob" ) ) {
		writeOutput( "Bob is in the array." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
You can also pass a function that says whether an item matches. This finds the first person who is over 18:
</p>

<pre><code class="language-markup">&lt;cfscript&gt;
	people = [{ name: "Ann", age: 12 }, { name: "Bob", age: 40 }];
	position = arrayFind(people, function(person) {
		return person.age &gt; 18;
	});
	writeOutput(people[position].name);
&lt;/cfscript&gt;
</code></pre>

<p>
In BoxLang:
</p>

<pre><code class="language-markup">&lt;bx:script&gt;
	people   = [ { name : "Ann", age : 12 }, { name : "Bob", age : 40 } ];
	position = people.find( ( person ) =&gt; person.age &gt; 18 );
	writeOutput( people[ position ].name );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print Bob. If nothing might match, check that the position is not 0 before you use it.
</p>
