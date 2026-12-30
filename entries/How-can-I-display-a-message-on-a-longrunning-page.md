---
title: How can I display a message on a long-running page?
date: February 23, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Display and Layout
permalink: entries/How-can-I-display-a-message-on-a-longrunning-page.html
entryid: 64
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I display a message on a long-running page?</h3>

<p>
Use the flush tag. It sends what the page has produced so far to the browser, while the rest is still running:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;p&gt;This takes a moment, please wait...&lt;/p&gt;
&lt;cfflush&gt;

&lt;cfset sleep(500)&gt;

&lt;p&gt;Done.&lt;/p&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;p&gt;This takes a moment, please wait...&lt;/p&gt;
&lt;bx:flush&gt;

&lt;bx:set sleep( 500 )&gt;

&lt;p&gt;Done.&lt;/p&gt;
</code></pre>

<p>
After the first flush, the headers have been sent. You can no longer redirect, set a cookie, change the content type or add something to the head of the page. In CFML these are <code>&lt;cflocation&gt;</code>, <code>&lt;cfcookie&gt;</code>, <code>&lt;cfcontent&gt;</code>, <code>&lt;cfheader&gt;</code> and <code>&lt;cfhtmlhead&gt;</code>. Adobe ColdFusion gives an error for some of them. Others just do nothing, so put them all before the first flush.
</p>

<p>
The message may still arrive late. A web server or proxy in front of the engine can collect the page before it passes it on, and compression has the same effect.
</p>

<h4>A better way for long tasks</h4>

<p>
If the work takes more than a few seconds, do not make the browser wait for it. Start it in a thread, show a page at once, and let that page ask now and then whether the work is done:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset application.reportReady = false&gt;
&lt;cfthread action="run" name="buildReport"&gt;
	&lt;cfset sleep(500)&gt;
	&lt;cfset application.reportReady = true&gt;
&lt;/cfthread&gt;
&lt;p&gt;We are building your report.&lt;/p&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	application.reportReady = false;
	thread name="buildReport" {
		sleep( 500 );
		application.reportReady = true;
	}
&lt;/bx:script&gt;
&lt;p&gt;We are building your report.&lt;/p&gt;
</code></pre>

<p>
In real code, keep the state for each user or each task, not one value for the whole application.
</p>
