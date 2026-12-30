---
title: You have a string, such as user input, that you need to convert to a date/time object.
date: January 6, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-have-a-string-such-as-user-input-that-you-need-to-convert-to-a-datetime-object.html
entryid: 8
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You have a string, such as user input, that you need to convert to a date/time object.</h3>

<p>
Use <code>parseDateTime()</code>, and tell it which format to expect. Without a format, the engine has to guess, and 05/03/2026 can mean either May 3 or 5 March.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDate = parseDateTime("05/03/2026", "dd/MM/yyyy")&gt;
&lt;cfoutput&gt;#dateFormat(theDate, "mmmm d, yyyy")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set theDate = parseDateTime( "05/03/2026", "dd/MM/yyyy" )&gt;
&lt;bx:output&gt;#dateFormat( theDate, "MMMM d, yyyy" )#&lt;/bx:output&gt;
</code></pre>

<p>
Both print March 5, 2026. The format uses Java's letters in all three engines, so months are a capital M and minutes are a small m.
</p>

<p>
If the text does not fit the format, <code>parseDateTime()</code> throws an error. Put it in a try block when the text comes from a user:
</p>

<pre><code class="language-markup">&lt;cfset answer = "banana"&gt;
&lt;cftry&gt;
	&lt;cfset theDate = parseDateTime(answer, "yyyy-MM-dd")&gt;
	&lt;cfcatch&gt;
		Please enter a date such as 2026-03-05.
	&lt;/cfcatch&gt;
&lt;/cftry&gt;
</code></pre>

<p>
In a web form, <code>&lt;input type="date"&gt;</code> avoids the problem. The browser shows a date picker and always sends yyyy-MM-dd.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Without a format:</b> all three engines read 12/31/2002 the US way, and also accept 2002-12-31.</li>
<li><b>Email dates:</b> Lucee and Adobe ColdFusion can read a date such as Tue, 31 Dec 2002 23:59:29 -0400. Lucee converts it to the time zone of the server. Adobe ColdFusion ignores the time zone, unless you add "POP" as the second argument. The result is then in GMT, here 2003-01-01 03:59:29. In Lucee, "POP" makes no difference. BoxLang needs the format "EEE, dd MMM yyyy HH:mm:ss Z".</li>
<li><b>By locale:</b> CFML also has <code>lsParseDateTime("31/12/2002", "en_GB")</code>. BoxLang does not have it without the bx-compat-cfml module.</li>
</ul>
