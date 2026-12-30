---
title: You need to get the current date/time from the server.
date: January 5, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-need-to-get-the-current-datetime-from-the-server.html
entryid: 2
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to get the current date/time from the server.</h3>

<p>
Use <code>now()</code>. It returns the current date and time of the server as a date object:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;#dateTimeFormat(now(), "yyyy-mm-dd HH:nn:ss")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;#dateTimeFormat( now(), "yyyy-MM-dd HH:mm:ss" )#&lt;/bx:output&gt;
</code></pre>

<p>
If you print <code>now()</code> without formatting it, you see a timestamp such as {ts '2026-03-05 21:07:09'}, which databases understand.
</p>

<p>
The time is in the time zone of the server, not of the visitor. To show another zone, pass its name as the third argument:
</p>

<pre><code class="language-markup">&lt;cfoutput&gt;#dateTimeFormat(now(), "yyyy-mm-dd HH:nn:ss", "Europe/Paris")#&lt;/cfoutput&gt;
</code></pre>

<p>
To see the time zone of the server, ask Java. This works in all three engines:
</p>

<pre><code class="language-markup">&lt;cfoutput&gt;#createObject("java", "java.util.TimeZone").getDefault().getID()#&lt;/cfoutput&gt;
</code></pre>
