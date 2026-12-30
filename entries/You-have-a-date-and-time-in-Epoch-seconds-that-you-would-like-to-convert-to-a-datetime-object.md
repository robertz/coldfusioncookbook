---
title: You have a date and time in Epoch seconds that you would like to convert to a date/time object.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-have-a-date-and-time-in-Epoch-seconds-that-you-would-like-to-convert-to-a-datetime-object.html
entryid: 14
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You have a date and time in Epoch seconds that you would like to convert to a date/time object.</h3>

<p>
Epoch seconds, also called Unix time, count the seconds since midnight UTC on January 1, 1970. Turn them into a date like this:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset epochSeconds = 1041397199&gt;
&lt;cfset theDate = createObject("java", "java.util.Date").init(javaCast("long", epochSeconds * 1000))&gt;
&lt;cfoutput&gt;#dateTimeFormat(theDate, "yyyy-mm-dd HH:nn:ss")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	epochSeconds = 1041397199;
	theDate      = dateAdd( "s", epochSeconds, createDateTime( 1970, 1, 1, 0, 0, 0, 0, "UTC" ) );
	writeOutput( dateTimeFormat( theDate, "yyyy-MM-dd HH:mm:ss" ) );
&lt;/bx:script&gt;
</code></pre>

<p>
The result is in the time zone of the server. On a server in New York, both print 2002-12-31 23:59:59.
</p>

<p>
To show the time in UTC instead, pass the time zone when you format the date:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;#dateTimeFormat(theDate, "yyyy-mm-dd HH:nn:ss", "UTC")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;#dateTimeFormat( theDate, "yyyy-MM-dd HH:mm:ss", "UTC" )#&lt;/bx:output&gt;
</code></pre>

<p>
This prints 2003-01-01 04:59:59 on every server.
</p>

<h4>Milliseconds</h4>

<p>
Java works in milliseconds, which is why the CFML sample multiplies by 1000. If your number already has 13 digits, it is in milliseconds, so leave that step out. In BoxLang, divide it by 1000.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Older code:</b> you may see <code>dateAdd("s", seconds, dateConvert("utc2Local", "January 1 1970 00:00"))</code>. It works in Adobe ColdFusion and Lucee, but in BoxLang the result is off by the server's distance from UTC.</li>
</ul>
