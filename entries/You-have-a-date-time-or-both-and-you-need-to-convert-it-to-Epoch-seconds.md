---
title: You have a date, time, or both and you need to convert it to Epoch seconds.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-have-a-date-time-or-both-and-you-need-to-convert-it-to-Epoch-seconds.html
entryid: 13
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You have a date, time, or both and you need to convert it to Epoch seconds.</h3>

<p>
Epoch seconds, also called Unix time, count the seconds since midnight UTC on January 1, 1970. Other languages and many APIs use them. Every date object can give you the number of milliseconds, so divide by 1000:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDate = createDateTime(2002, 12, 31, 19, 0, 0)&gt;
&lt;cfset epochSeconds = int(theDate.getTime() / 1000)&gt;
&lt;cfoutput&gt;#epochSeconds#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	theDate      = createDateTime( 2002, 12, 31, 19, 0, 0 );
	epochSeconds = int( theDate.getTime() / 1000 );
	writeOutput( epochSeconds );
&lt;/bx:script&gt;
</code></pre>

<p>
The date is read in the time zone of the server. On a server in New York, both print 1041379200.
</p>

<h4>A date that is already in UTC</h4>

<p>
If the year, month, day and time are in UTC, do not use the sample above. It would read them in the time zone of the server. Say that they are UTC:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset instant = createObject("java", "java.time.Instant")&gt;
&lt;cfset epochSeconds = instant.parse("2026-07-01T12:00:00Z").getEpochSecond()&gt;
&lt;cfoutput&gt;#epochSeconds#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	theDate      = createDateTime( 2026, 7, 1, 12, 0, 0, 0, "UTC" );
	epochSeconds = int( theDate.getTime() / 1000 );
	writeOutput( epochSeconds );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print 1782907200 on every server. If you have a date object in CFML, make the text with <code>dateFormat(theDate, "yyyy-mm-dd") &amp; "T" &amp; timeFormat(theDate, "HH:mm:ss") &amp; "Z"</code>.
</p>

<h4>Good to know</h4>

<p>
For the current time, <code>int(getTickCount() / 1000)</code> is shorter.
</p>

<p>
If the value is still a string, turn it into a date with <code>parseDateTime()</code> before you call <code>getTime()</code>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Older code:</b> a common way is <code>dateDiff()</code> between January 1, 1970 and a date passed through <code>dateConvert()</code>. In our tests, dates in summer came out an hour or more wrong on every engine, because of daylight saving time.</li>
</ul>
