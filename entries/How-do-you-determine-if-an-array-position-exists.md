---
title: How do you determine if an array position exists?
date: January 12, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Data Structures
permalink: entries/How-do-you-determine-if-an-array-position-exists.html
entryid: 27
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you determine if an array position exists?</h3>

<p>
Use <code>arrayIsDefined()</code>. It is false for a position past the end of the array and for one that was never filled:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset names = []&gt;
&lt;cfset names[1] = "Jacob"&gt;
&lt;cfset names[3] = "Lynn"&gt;
&lt;cfoutput&gt;
Length: #arrayLen(names)#&lt;br&gt;
Position 2: #arrayIsDefined(names, 2)#&lt;br&gt;
Position 3: #arrayIsDefined(names, 3)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	names      = [];
	names[ 1 ] = "Jacob";
	names[ 3 ] = "Lynn";
&lt;/bx:script&gt;
&lt;bx:output&gt;
Length: #names.len()#&lt;br&gt;
Position 2: #names.isDefined( 2 )#&lt;br&gt;
Position 3: #names.isDefined( 3 )#
&lt;/bx:output&gt;
</code></pre>

<p>
The length is 3, position 2 is false and position 3 is true. Adobe ColdFusion prints NO and YES.
</p>

<p>
The length counts the gap, so checking it is only enough when you know that every position was filled. Older code reads the position inside a try block and catches the error. That is no longer needed, and neither is the function <code>arrayDefinedAt()</code> from cflib.org, which the first version of this entry mentioned.
</p>
