---
title: How can I cache a ColdFusion page on both the client machine and the ColdFusion server?
date: March 2, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-cache-a-ColdFusion-page-on-both-the-client-machine-and-the-ColdFusion-server.html
entryid: 69
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I cache a ColdFusion page on both the client machine and the ColdFusion server?</h3>

<p>
Do two things on the page. Tell the browser how long it may keep the page, and let the server keep the part that takes long to build:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfheader name="Cache-Control" value="public, max-age=300"&gt;

&lt;cfcache action="cache" timespan="#createTimeSpan(0, 1, 0, 0)#"&gt;
	&lt;cfoutput&gt;This was made at #timeFormat(now(), "HH:mm:ss")#.&lt;/cfoutput&gt;
&lt;/cfcache&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:header name="Cache-Control" value="public, max-age=300"&gt;

&lt;bx:cache action="cache" timespan="#createTimeSpan( 0, 1, 0, 0 )#"&gt;
	&lt;bx:output&gt;This was made at #timeFormat( now(), "HH:mm:ss" )#.&lt;/bx:output&gt;
&lt;/bx:cache&gt;
</code></pre>

<p>
A visitor who comes back within 5 minutes (300 seconds) gets the page from their own browser, without a request. Everybody else gets the copy that the server made, which is at most an hour old.
</p>

<p>
If the page shows something else for each address, such as recipe.cfm?id=5, <a href="/entries/How-can-I-cache-a-ColdFusion-page-on-the-ColdFusion-server.html">give each version its own key</a>.
</p>

<p>
Keep the time for the browser short. You can clear the cache on your server, but not the ones of your visitors.
</p>

<p>
<code>public</code> allows proxies and content delivery networks to keep the page too. Use <code>private</code> for a page with personal data, and leave out the server part.
</p>

<p>
Older code uses <code>&lt;cfcache action="optimal"&gt;</code> at the top of the page, which combines both in one tag. The two separate parts are clearer, and work the same way everywhere.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Directory:</b> older code can name a folder for the stored pages with <code>directory</code>. Adobe ColdFusion 2023 accepts it, but it wrote no files there in our test. Lucee does. You only need it if you want to see or move the files.</li>
<li><b>Adobe ColdFusion:</b> needs the caching package (<code>cfpm install caching</code>).</li>
</ul>

<p>
See also <a href="/entries/How-can-I-cache-a-ColdFusion-page-on-the-ColdFusion-server.html">caching only on the server</a> and <a href="/entries/How-can-I-cache-a-ColdFusion-page-on-the-client-machine.html">caching only in the browser</a>.
</p>
