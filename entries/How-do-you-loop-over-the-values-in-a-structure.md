---
title: How do you loop over the values in a structure?
date: January 10, 2006
author: Charlie Griefer
authorwebsite: http://charlie.griefer.com/
categories:
- Data Structures
permalink: entries/How-do-you-loop-over-the-values-in-a-structure.html
entryid: 23
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you loop over the values in a structure?</h3>

<p>
Loop over the keys, and use each key to read its value:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset person = { "name": "Harvey", "phone": "555-1212" }&gt;
&lt;cfloop collection="#person#" item="key"&gt;
	&lt;cfoutput&gt;#key#: #person[key]#&lt;br&gt;&lt;/cfoutput&gt;
&lt;/cfloop&gt;
</code></pre>

<p>
In script, use a for-in loop:
</p>

<pre><code class="language-markup">&lt;cfscript&gt;
	for (key in person) {
		writeOutput("#key#: #person[key]#&lt;br&gt;");
	}
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	person = { name : "Harvey", phone : "555-1212" };
	person.each( ( key, value ) =&gt; {
		writeOutput( "#key#: #value#&lt;br&gt;" );
	} );
&lt;/bx:script&gt;
</code></pre>

<p>
The for-in loop works in BoxLang too, and <code>structEach()</code> does the same as <code>each()</code> in CFML.
</p>

<p>
The keys can come in any order. If the order matters, create the structure with <code>structNew("ordered")</code>, or <a href="/entries/How-do-I-sort-a-structure.html">sort it first</a>.
</p>
