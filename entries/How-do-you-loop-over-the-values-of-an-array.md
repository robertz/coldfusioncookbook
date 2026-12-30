---
title: How do you loop over the values of an array?
date: January 12, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Data Structures
permalink: entries/How-do-you-loop-over-the-values-of-an-array.html
entryid: 26
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you loop over the values of an array?</h3>

<p>
Loop over the array itself. You do not need to count positions:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset names = ["Jacob", "Lynn", "Noah"]&gt;
&lt;cfloop array="#names#" index="name"&gt;
	&lt;cfoutput&gt;#name#&lt;br&gt;&lt;/cfoutput&gt;
&lt;/cfloop&gt;
</code></pre>

<p>
In script:
</p>

<pre><code class="language-markup">&lt;cfscript&gt;
	for (name in names) {
		writeOutput("#name#&lt;br&gt;");
	}
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	names = [ "Jacob", "Lynn", "Noah" ];
	names.each( ( name, position ) =&gt; {
		writeOutput( "#position#: #name#&lt;br&gt;" );
	} );
&lt;/bx:script&gt;
</code></pre>

<p>
<code>each()</code> also gives you the position. In CFML, use <code>arrayEach()</code>, or a loop from 1 to <code>arrayLen(names)</code>.
</p>

<h4>Arrays with gaps</h4>

<p>
If you fill positions 1, 3 and 5, <code>arrayLen()</code> returns 5, and reading position 2 can cause an error. Loop over the positions and check each one with <a href="/entries/How-do-you-determine-if-an-array-position-exists.html">arrayIsDefined()</a>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset names = []&gt;
&lt;cfset names[1] = "Jacob"&gt;
&lt;cfset names[3] = "Lynn"&gt;
&lt;cfset names[5] = "Noah"&gt;

&lt;cfloop from="1" to="#arrayLen(names)#" index="position"&gt;
	&lt;cfif arrayIsDefined(names, position)&gt;
		&lt;cfoutput&gt;#position#: #names[position]#&lt;br&gt;&lt;/cfoutput&gt;
	&lt;/cfif&gt;
&lt;/cfloop&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	names = [];
	names[ 1 ] = "Jacob";
	names[ 3 ] = "Lynn";
	names[ 5 ] = "Noah";

	for ( position = 1; position &lt;= names.len(); position++ ) {
		if ( arrayIsDefined( names, position ) ) {
			writeOutput( "#position#: #names[ position ]#&lt;br&gt;" );
		}
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Both print positions 1, 3 and 5.
</p>
