---
title: How do you determine the beginning of a given week?
date: June 13, 2006
author: Oliver Merk
authorwebsite: http://www.merkconsulting.com
categories:
- Dates/Times
permalink: entries/How-do-you-determine-the-beginning-of-a-given-week.html
entryid: 101
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you determine the beginning of a given week?</h3>

<p>
<code>dayOfWeek()</code> returns 1 for Sunday up to 7 for Saturday. Go back that many days, less one, to reach the Sunday that starts the week:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDate = createDate(2026, 3, 5)&gt;
&lt;cfset weekStart = dateAdd("d", 1 - dayOfWeek(theDate), theDate)&gt;
&lt;cfoutput&gt;#dateFormat(weekStart, "yyyy-mm-dd")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set theDate = createDate( 2026, 3, 5 )&gt;
&lt;bx:set weekStart = dateAdd( "d", 1 - dayOfWeek( theDate ), theDate )&gt;
&lt;bx:output&gt;#dateFormat( weekStart, "yyyy-MM-dd" )#&lt;/bx:output&gt;
</code></pre>

<p>
Both print 2026-03-01, which is a Sunday.
</p>

<p>
If your week starts on Monday, use this number of days instead. It works for a Sunday too, which then belongs to the week before:
</p>

<pre><code class="language-markup">-((dayOfWeek(theDate) + 5) mod 7)
</code></pre>

<p>
For any other day, put its number in <code>firstDay</code>, from 1 for Sunday to 7 for Saturday:
</p>

<pre><code class="language-markup">-((dayOfWeek(theDate) - firstDay + 7) mod 7)
</code></pre>

<p>
If the date also has a time, the result keeps that time. Build it with <code>createDate()</code> first if you want midnight.
</p>
