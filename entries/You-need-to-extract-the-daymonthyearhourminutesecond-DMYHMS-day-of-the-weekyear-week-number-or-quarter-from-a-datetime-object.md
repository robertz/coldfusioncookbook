---
title: You need to extract the day/month/year/hour/minute/second (DMYHMS), day of the week/year, week number, or quarter from a date/time object.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-need-to-extract-the-daymonthyearhourminutesecond-DMYHMS-day-of-the-weekyear-week-number-or-quarter-from-a-datetime-object.html
entryid: 12
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to extract the day/month/year/hour/minute/second (DMYHMS), day of the week/year, week number, or quarter from a date/time object.</h3>

<p>
There is a function for each part of a date, and <code>datePart()</code> does the same job with a letter:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDate = createDateTime(2026, 3, 5, 21, 7, 9)&gt;
&lt;cfoutput&gt;
Year #year(theDate)#, month #month(theDate)#, day #day(theDate)#&lt;br&gt;
#hour(theDate)# hours, #minute(theDate)# minutes, #second(theDate)# seconds&lt;br&gt;
Day #dayOfWeek(theDate)# of the week, day #dayOfYear(theDate)# of the year&lt;br&gt;
Quarter #quarter(theDate)#, or #datePart("q", theDate)#&lt;br&gt;
#dateFormat(theDate, "dddd")# in #dateFormat(theDate, "mmmm")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set theDate = createDateTime( 2026, 3, 5, 21, 7, 9 )&gt;
&lt;bx:output&gt;
Year #year( theDate )#, month #month( theDate )#, day #day( theDate )#&lt;br&gt;
#hour( theDate )# hours, #minute( theDate )# minutes, #second( theDate )# seconds&lt;br&gt;
Day #dayOfWeek( theDate )# of the week, day #dayOfYear( theDate )# of the year&lt;br&gt;
Quarter #quarter( theDate )#, or #datePart( "q", theDate )#&lt;br&gt;
#dateFormat( theDate, "EEEE" )# in #dateFormat( theDate, "MMMM" )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">Year 2026, month 3, day 5
21 hours, 7 minutes, 9 seconds
Day 5 of the week, day 64 of the year
Quarter 1, or 1
Thursday in March
</code></pre>

<h4>The letters for datePart()</h4>

<p>
These work on all three engines:
</p>

<table>
<tr><th>Letter</th><th>Part</th><th>Function</th></tr>
<tr><td><code>yyyy</code></td><td>Year</td><td><code>year()</code></td></tr>
<tr><td><code>q</code></td><td>Quarter</td><td><code>quarter()</code></td></tr>
<tr><td><code>m</code></td><td>Month</td><td><code>month()</code></td></tr>
<tr><td><code>ww</code></td><td>Week of the year</td><td><code>week()</code></td></tr>
<tr><td><code>y</code></td><td>Day of the year</td><td><code>dayOfYear()</code></td></tr>
<tr><td><code>d</code></td><td>Day of the month</td><td><code>day()</code></td></tr>
<tr><td><code>w</code></td><td>Day of the week</td><td><code>dayOfWeek()</code></td></tr>
<tr><td><code>h</code></td><td>Hour</td><td><code>hour()</code></td></tr>
<tr><td><code>n</code></td><td>Minute</td><td><code>minute()</code></td></tr>
<tr><td><code>s</code></td><td>Second</td><td><code>second()</code></td></tr>
</table>

<p>
Days of the week run from 1 for Sunday to 7 for Saturday.
</p>

<h4>Week number</h4>

<p>
<code>week(theDate)</code> gives a number, but the engines do not count in the same way. If the number matters, use the rule of ISO 8601, which most calendars in Europe follow. Weeks start on Monday, and week 1 is the one with the first Thursday of the year:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset isoWeek = createObject("java", "java.time.temporal.IsoFields").WEEK_OF_WEEK_BASED_YEAR&gt;
&lt;cfset theDay = createObject("java", "java.time.LocalDate").of(2026, 12, 31)&gt;
&lt;cfoutput&gt;Week #theDay.get(isoWeek)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	isoWeek = createObject( "java", "java.time.temporal.IsoFields" ).WEEK_OF_WEEK_BASED_YEAR;
	theDay  = createObject( "java", "java.time.LocalDate" ).of( 2026, 12, 31 );
	writeOutput( "Week #theDay.get( isoWeek )#" );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print Week 53.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Week numbers:</b> <code>week()</code> does not follow one standard. For December 31, 2002 it returns 53 in Adobe ColdFusion and Lucee, and 1 in BoxLang. The ISO number for that day is 1.</li>
<li><b>Names of days and months:</b> in CFML, <code>dayOfWeekAsString()</code> and <code>monthAsString()</code> take a number. In BoxLang they take the date itself. The <code>dateFormat()</code> masks above avoid the difference.</li>
</ul>
