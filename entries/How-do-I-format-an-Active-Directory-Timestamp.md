---
title: How do I format an Active Directory Timestamp?
date: July 12, 2006
author: Tariq Ahmed
authorwebsite: http://www.cflex.net/
categories:
- Dates/Times
permalink: entries/How-do-I-format-an-Active-Directory-Timestamp.html
entryid: 105
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I format an Active Directory Timestamp?</h3>

<p>
Active Directory stores some times as the number of 100-nanosecond steps since January 1, 1601. Divide by 10,000,000 to get seconds, then subtract 11,644,473,600, the number of seconds between 1601 and 1970. The result is a normal Unix time, which Java can turn into a date:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset adTime = "127944393687163952"&gt;
&lt;cfset unixSeconds = int(adTime / 10000000) - 11644473600&gt;
&lt;cfset theDate = createObject("java", "java.util.Date").init(javaCast("long", unixSeconds * 1000))&gt;
&lt;cfoutput&gt;#dateTimeFormat(theDate, "yyyy-mm-dd HH:nn:ss")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	adTime      = "127944393687163952";
	unixSeconds = int( adTime / 10000000 ) - 11644473600;
	theDate     = dateAdd( "s", unixSeconds, createDateTime( 1970, 1, 1, 0, 0, 0, 0, "UTC" ) );
	writeOutput( dateTimeFormat( theDate, "yyyy-MM-dd HH:mm:ss" ) );
&lt;/bx:script&gt;
</code></pre>

<p>
The result is in the time zone of the server. On a server in New York, both print 2006-06-10 14:56:08.
</p>

<p>
The first version of this entry added minutes to January 1, 1601 with <code>dateAdd()</code> and then used <code>dateConvert()</code>. That loses the seconds. It can also be an hour wrong because of daylight saving time. For this number it gave 15:56:00 in our test.
</p>

<p>
Two values are special. In fields such as accountExpires, both 0 and 9223372036854775807 mean "never", so check for them first.
</p>
