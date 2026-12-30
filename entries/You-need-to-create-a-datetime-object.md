---
title: You need to create a date/time object.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-need-to-create-a-datetime-object.html
entryid: 3
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to create a date/time object.</h3>

<p>
Use <code>createDate()</code>, <code>createTime()</code> or <code>createDateTime()</code>. You pass the year, month and day as separate numbers, so there is no doubt about which is which:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDay = createDate(2026, 12, 31)&gt;
&lt;cfset theTime = createTime(19, 30, 0)&gt;
&lt;cfset theMoment = createDateTime(2026, 12, 31, 19, 30, 0)&gt;
&lt;cfoutput&gt;
#dateFormat(theDay, "yyyy-mm-dd")#&lt;br&gt;
#timeFormat(theTime, "HH:mm:ss")#&lt;br&gt;
#dateTimeFormat(theMoment, "yyyy-mm-dd HH:nn:ss")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	theDay    = createDate( 2026, 12, 31 );
	theTime   = createTime( 19, 30, 0 );
	theMoment = createDateTime( 2026, 12, 31, 19, 30, 0 );
&lt;/bx:script&gt;
&lt;bx:output&gt;
#dateFormat( theDay, "yyyy-MM-dd" )#&lt;br&gt;
#timeFormat( theTime, "HH:mm:ss" )#&lt;br&gt;
#dateTimeFormat( theMoment, "yyyy-MM-dd HH:mm:ss" )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">2026-12-31
19:30:00
2026-12-31 19:30:00
</code></pre>

<p>
Hours use the 24-hour clock. For the current date and time, use <code>now()</code>.
</p>

<p>
All three engines also turn a string such as "12/31/2026" into a date when a function needs one. Avoid relying on that. The engine reads it the US way, so 05/03/2026 becomes May 3 even if the writer meant 5 March. If you receive a string, see <a href="/entries/You-have-a-string-such-as-user-input-that-you-need-to-convert-to-a-datetime-object.html">how to convert a string to a date</a>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Years with two digits:</b> in "12/31/30", Adobe ColdFusion and Lucee read 30 to 99 as 1930 to 1999, and 00 to 29 as 2000 to 2029. BoxLang reads all of them as 2000 to 2099. Always write four digits.</li>
<li><b>A time without a date:</b> each engine fills in a different day behind the scenes. For example, Adobe ColdFusion uses December 30, 1899 and BoxLang uses January 1, 1970. Only format or compare the time part.</li>
<li><b>Dates as numbers:</b> in CFML, adding 1 to a date gives a number that counts days from 1899. BoxLang counts from another starting point. Use <code>dateAdd()</code> instead of arithmetic.</li>
</ul>
