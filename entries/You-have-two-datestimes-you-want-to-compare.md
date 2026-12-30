---
title: You have two dates/times you want to compare.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-have-two-datestimes-you-want-to-compare.html
entryid: 11
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You have two dates/times you want to compare.</h3>

<p>
Compare date objects with the normal operators, or use <code>dateCompare()</code> when you want to ignore part of the value, such as the time:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset opens = createDateTime(2026, 3, 5, 9, 0, 0)&gt;
&lt;cfset closes = createDateTime(2026, 3, 5, 17, 30, 0)&gt;

&lt;cfif opens lt closes&gt;
	It opens before it closes.&lt;br&gt;
&lt;/cfif&gt;
&lt;cfif dateCompare(opens, closes, "d") eq 0&gt;
	Both are on the same day.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	opens  = createDateTime( 2026, 3, 5, 9, 0, 0 );
	closes = createDateTime( 2026, 3, 5, 17, 30, 0 );

	if ( opens &lt; closes ) {
		writeOutput( "It opens before it closes.&lt;br&gt;" );
	}
	if ( dateCompare( opens, closes, "d" ) == 0 ) {
		writeOutput( "Both are on the same day." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
<code>dateCompare()</code> returns -1 if the first date is earlier, 0 if they are equal and 1 if the first is later. The optional third argument sets how exact to be: s (second), n (minute), h (hour), d (day), m (month) or yyyy (year).
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Compare dates, not strings:</b> <code>"12/31/1999" lt "1/1/2000"</code> is true in Adobe ColdFusion, but false in Lucee and BoxLang, which compare the two as text. Turn strings into dates with <code>parseDateTime()</code> first.</li>
</ul>
