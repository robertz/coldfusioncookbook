---
title: How do I make a template pause(sleep)?
date: February 22, 2006
author: Steve Gustafson
authorwebsite: http://blog.geopoly.com/
categories:
- Miscellaneous
permalink: entries/How-do-I-make-a-template-pausesleep.html
entryid: 61
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I make a template pause(sleep)?</h3>

<p>
Use the <code>sleep()</code> function. It pauses the current request for the number of milliseconds you give it, and works the same way in all three engines.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset started = getTickCount()&gt;
&lt;cfset sleep(1000)&gt;
&lt;cfoutput&gt;Paused for #getTickCount() - started# milliseconds.&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	started = getTickCount();
	sleep( 1000 );
	writeOutput( &quot;Paused for #getTickCount() - started# milliseconds.&quot; );
&lt;/bx:script&gt;
</code></pre>

<p>
A sleeping request still holds its thread, so keep pauses short on a busy site. For work that should happen later, use a scheduled task instead.
</p>

<p>
Older code often calls Java's <code>Thread.sleep()</code> through <code>createObject()</code>, from the days when CFML had no sleep function. It still works, but there is no longer a reason to write it that way.
</p>
