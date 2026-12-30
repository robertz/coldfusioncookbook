---
title: You want to add to or subtract from a date/time object.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-want-to-add-to-or-subtract-from-a-datetime-object.html
entryid: 10
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You want to add to or subtract from a date/time object.</h3>

<p>
Use <code>dateAdd()</code>. It takes the unit, how many to add, and the date. Use a negative number to subtract:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDate = createDateTime(2026, 1, 31, 12, 0, 0)&gt;
&lt;cfoutput&gt;
#dateFormat(dateAdd("d", 10, theDate), "yyyy-mm-dd")#&lt;br&gt;
#dateFormat(dateAdd("m", 1, theDate), "yyyy-mm-dd")#&lt;br&gt;
#timeFormat(dateAdd("n", -10, theDate), "HH:mm")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set theDate = createDateTime( 2026, 1, 31, 12, 0, 0 )&gt;
&lt;bx:output&gt;
#dateFormat( dateAdd( "d", 10, theDate ), "yyyy-MM-dd" )#&lt;br&gt;
#dateFormat( dateAdd( "m", 1, theDate ), "yyyy-MM-dd" )#&lt;br&gt;
#timeFormat( dateAdd( "n", -10, theDate ), "HH:mm" )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">2026-02-10
2026-02-28
11:50
</code></pre>

<p>
One month after January 31 is February 28, because February has no 31st.
</p>

<p>
The units are s (second), n (minute), h (hour), d (day), w (weekday), ww (week), m (month), q (quarter) and yyyy (year). Adding weekdays skips Saturdays and Sundays, but not public holidays. Older code may also use <code>y</code>, the day of the year, which does the same as <code>d</code>.
</p>

<p>
<code>dateAdd()</code> returns a new date and leaves the original as it was.
</p>
