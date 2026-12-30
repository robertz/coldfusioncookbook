---
title: You need to format a date/time object.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-need-to-format-a-datetime-object.html
entryid: 7
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to format a date/time object.</h3>

<p>
Use <code>dateFormat()</code> for the date, <code>timeFormat()</code> for the time and <code>dateTimeFormat()</code> for both together. Each takes a date/time object and a mask that describes the result.
</p>

<p>
The functions have the same names everywhere, but the masks do not: BoxLang uses the masks of Java's DateTimeFormatter, where upper and lower case letters have different meanings.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDate = createDateTime(2026, 3, 5, 21, 7, 9)&gt;
&lt;cfoutput&gt;
#dateFormat(theDate, &quot;yyyy-mm-dd&quot;)#&lt;br&gt;
#dateFormat(theDate, &quot;dddd, mmmm d, yyyy&quot;)#&lt;br&gt;
#timeFormat(theDate, &quot;h:mm tt&quot;)#&lt;br&gt;
#dateTimeFormat(theDate, &quot;yyyy-mm-dd HH:nn:ss&quot;)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set theDate = createDateTime( 2026, 3, 5, 21, 7, 9 )&gt;
&lt;bx:output&gt;
#dateFormat( theDate, &quot;yyyy-MM-dd&quot; )#&lt;br&gt;
#dateFormat( theDate, &quot;EEEE, MMMM d, yyyy&quot; )#&lt;br&gt;
#timeFormat( theDate, &quot;h:mm a&quot; )#&lt;br&gt;
#dateTimeFormat( theDate, &quot;yyyy-MM-dd HH:mm:ss&quot; )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">2026-03-05
Thursday, March 5, 2026
9:07 PM
2026-03-05 21:07:09
</code></pre>

<p>
Without a mask, <code>dateFormat(theDate)</code> gives 05-Mar-26 and <code>timeFormat(theDate)</code> gives 09:07 PM on all three engines.
</p>

<h4>Common masks</h4>

<table>
<tr><th>To show</th><th>CFML</th><th>BoxLang</th></tr>
<tr><td>Day: 5, 05</td><td><code>d</code>, <code>dd</code></td><td><code>d</code>, <code>dd</code></td></tr>
<tr><td>Weekday: Thu, Thursday</td><td><code>ddd</code>, <code>dddd</code></td><td><code>EEE</code>, <code>EEEE</code></td></tr>
<tr><td>Month: 3, 03, Mar, March</td><td><code>m</code>, <code>mm</code>, <code>mmm</code>, <code>mmmm</code></td><td><code>M</code>, <code>MM</code>, <code>MMM</code>, <code>MMMM</code></td></tr>
<tr><td>Year: 26, 2026</td><td><code>yy</code>, <code>yyyy</code></td><td><code>yy</code>, <code>yyyy</code></td></tr>
<tr><td>Hour, 12-hour clock: 9, 09</td><td><code>h</code>, <code>hh</code></td><td><code>h</code>, <code>hh</code></td></tr>
<tr><td>Hour, 24-hour clock: 9, 09</td><td><code>H</code>, <code>HH</code></td><td><code>H</code>, <code>HH</code></td></tr>
<tr><td>Minutes: 7, 07</td><td><code>m</code>, <code>mm</code> in <code>timeFormat()</code>, and <code>n</code>, <code>nn</code> in <code>dateTimeFormat()</code></td><td><code>m</code>, <code>mm</code></td></tr>
<tr><td>Seconds: 9, 09</td><td><code>s</code>, <code>ss</code></td><td><code>s</code>, <code>ss</code></td></tr>
<tr><td>AM or PM</td><td><code>tt</code></td><td><code>a</code></td></tr>
<tr><td>A or P</td><td><code>t</code></td><td>none</td></tr>
<tr><td>A standard format</td><td><code>short</code>, <code>medium</code>, <code>long</code>, <code>full</code></td><td><code>short</code>, <code>medium</code>, <code>long</code>, <code>full</code></td></tr>
</table>

<h4>Other languages</h4>

<p>
In CFML, <code>lsDateFormat()</code> and <code>lsTimeFormat()</code> follow a locale. In BoxLang, pass the locale to <code>dateFormat()</code>. Both of these print 5 mars 2026:
</p>

<pre><code class="language-markup">&lt;cfoutput&gt;#lsDateFormat(createDate(2026, 3, 5), &quot;d mmmm yyyy&quot;, &quot;fr_FR&quot;)#&lt;/cfoutput&gt;
</code></pre>

<pre><code class="language-markup">&lt;bx:output&gt;#dateFormat( date = createDate( 2026, 3, 5 ), mask = &quot;d MMMM yyyy&quot;, locale = &quot;fr_FR&quot; )#&lt;/bx:output&gt;
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>CFML masks on BoxLang can be wrong without an error:</b> without the <code>bx-compat-cfml</code> module, <code>yyyy-mm-dd</code> puts the minutes where the month should be, giving 2026-07-05 for the date above. Other CFML masks, such as <code>dddd</code> or <code>tt</code>, cause an error. With the module installed, <code>.cfm</code> files accept the CFML masks.</li>
<li><b>Minutes in <code>dateTimeFormat()</code>:</b> in Adobe ColdFusion and Lucee, <code>HH:mm:ss</code> prints the month between the hour and the seconds. Use <code>nn</code> for minutes.</li>
<li><b>Upper case DD:</b> Adobe ColdFusion and BoxLang read <code>DD</code> as the day of the year, so 5 March becomes 64. Lucee reads it as the day of the month. Use lower case.</li>
</ul>
