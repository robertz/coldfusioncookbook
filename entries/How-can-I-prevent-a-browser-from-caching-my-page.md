---
title: How can I prevent a browser from caching my page?
date: February 7, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-prevent-a-browser-from-caching-my-page.html
entryid: 54
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I prevent a browser from caching my page?</h3>

<p>
Send one header:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfheader name="Cache-Control" value="no-store"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:header name="Cache-Control" value="no-store"&gt;
</code></pre>

<p>
<code>no-store</code> tells the browser and everything in between not to keep a copy at all. Use it for pages with private data, such as an account or a bank statement.
</p>

<p>
Often you want something milder. <code>no-cache</code> lets the browser keep a copy, but it must ask you whether it is still good every time.
</p>

<p>
Older examples send three headers, with Pragma and Expires as well. Those were for browsers that nobody uses anymore. The same goes for <code>&lt;meta http-equiv="expires"&gt;</code> in the page, which proxies never looked at.
</p>

<p>
To do this for a whole application, put the header in <code>onRequestStart()</code>.
</p>

<p>
To check it, open the network tab of the developer tools in your browser and look at the response headers. Reload the page there with the cache switched on, because many people have it switched off in that window.
</p>
