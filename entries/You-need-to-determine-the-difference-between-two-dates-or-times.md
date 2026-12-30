---
title: You need to determine the difference between two dates or times.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-need-to-determine-the-difference-between-two-dates-or-times.html
entryid: 9
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to determine the difference between two dates or times.</h3>

<p>
Use <code>dateDiff()</code>. It takes the unit you want, then the two dates. The result is positive when the second date is later and negative when it is earlier:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset startsAt = createDateTime(2026, 4, 5, 12, 0, 0)&gt;
&lt;cfset endsAt = createDateTime(2026, 4, 8, 15, 0, 0)&gt;
&lt;cfoutput&gt;
#dateDiff("d", startsAt, endsAt)# days&lt;br&gt;
#dateDiff("h", startsAt, endsAt)# hours
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	startsAt = createDateTime( 2026, 4, 5, 12, 0, 0 );
	endsAt   = createDateTime( 2026, 4, 8, 15, 0, 0 );
&lt;/bx:script&gt;
&lt;bx:output&gt;
#dateDiff( "d", startsAt, endsAt )# days&lt;br&gt;
#dateDiff( "h", startsAt, endsAt )# hours
&lt;/bx:output&gt;
</code></pre>

<p>
Only whole units count, so three days and three hours is 3 days, or 75 hours.
</p>

<table>
<tr><th>Unit</th><th>Meaning</th></tr>
<tr><td><code>s</code></td><td>Seconds</td></tr>
<tr><td><code>n</code></td><td>Minutes</td></tr>
<tr><td><code>h</code></td><td>Hours</td></tr>
<tr><td><code>d</code></td><td>Days</td></tr>
<tr><td><code>ww</code></td><td>Weeks</td></tr>
<tr><td><code>m</code></td><td>Months</td></tr>
<tr><td><code>q</code></td><td>Quarters</td></tr>
<tr><td><code>yyyy</code></td><td>Years</td></tr>
</table>

<p>
Older code may use <code>y</code>, the day of the year. In <code>dateDiff()</code> it does the same as <code>d</code>.
</p>

<p>
Minutes are <code>n</code> because <code>m</code> means months. To get someone's age, use <code>dateDiff("yyyy", birthDate, now())</code>, which counts completed years.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>The w unit:</b> between two Mondays two weeks apart, <code>dateDiff("w", …)</code> returns 10 working days in Adobe ColdFusion and 2 weeks in Lucee and BoxLang. Use <code>ww</code> for weeks.</li>
<li><b>Daylight saving time:</b> hours are counted as they really passed. When the clocks change between the two dates, you get one hour more or less than you might expect.</li>
</ul>
