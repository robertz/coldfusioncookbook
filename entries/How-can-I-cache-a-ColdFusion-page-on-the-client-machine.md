---
title: How can I cache a ColdFusion page on the client machine?
date: February 22, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-cache-a-ColdFusion-page-on-the-client-machine.html
entryid: 63
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I cache a ColdFusion page on the client machine?</h3>

<p>
Send a Cache-Control header. It tells the browser how many seconds it may use its own copy without asking you:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfheader name="Cache-Control" value="private, max-age=600"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:header name="Cache-Control" value="private, max-age=600"&gt;
</code></pre>

<p>
<code>private</code> means that only the browser of this visitor may keep it, which makes this safe for personal pages. For a page that is the same for everybody, use <code>public</code>.
</p>

<p>
Think about the number. If you make a mistake on a page, visitors keep seeing it until their copy is too old. Ten minutes is a good start.
</p>

<p>
For images, style sheets and scripts, set the header in the web server and use a long time, such as a year. Change the file name when the file changes, for example site.v2.css.
</p>

<p>
Older code uses <code>&lt;cfcache action="clientCache" timespan="#createTimeSpan(0, 0, 10, 0)#"&gt;</code> for this. The header does the same and works on every engine.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Directory:</b> older code can also have a <code>directory</code> attribute here. The page is kept by the browser, so it has no use.</li>
<li><b>BoxLang:</b> does not have the <code>clientCache</code> action yet in 1.20.</li>
</ul>
