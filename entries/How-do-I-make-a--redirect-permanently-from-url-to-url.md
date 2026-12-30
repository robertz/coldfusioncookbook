---
title: How do I make a 301 redirect (permanently) from url1 to url2?
date: June 19, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Miscellaneous
permalink: entries/How-do-I-make-a--redirect-permanently-from-url-to-url.html
entryid: 103
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I make a 301 redirect (permanently) from url1 to url2?</h3>

<p>
Use the location tag with status code 301. It tells browsers and search engines that the page has moved for good:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cflocation url="https://www.example.com/new-page" statusCode="301" addToken="false"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set location( url = "https://www.example.com/new-page", addToken = false, statusCode = 301 )&gt;
</code></pre>

<p>
Set <code>addToken</code> to false. Otherwise the ID of the session can end up in the address, where others may see it.
</p>

<p>
The tag must run before anything is sent to the browser. Nothing after it is run.
</p>

<p>
The first version of this entry wrote the two headers itself. That gives the same answer to the browser, but the rest of the page still runs, so it needs a <code>&lt;cfabort&gt;</code>:
</p>

<pre><code class="language-markup">&lt;cfheader statusCode="301"&gt;
&lt;cfheader name="Location" value="https://www.example.com/new-page"&gt;
&lt;cfabort&gt;
</code></pre>

<p>
Browsers remember a 301 for a long time. Try it first with 302, which is temporary, and change it to 301 when you are sure.
</p>

<p>
If a form may be sent to the old address, use 308. It is as permanent as 301, but the browser sends the form again to the new address.
</p>

<h4>Many pages at once</h4>

<p>
If a whole folder or site has moved, let the web server do it. The engine is then not needed at all. In nginx:
</p>

<pre><code class="language-markup">location /old/ {
    rewrite ^/old/(.*)$ /new/$1 permanent;
}
</code></pre>

<p>
In Apache:
</p>

<pre><code class="language-markup">RedirectMatch 301 "^/old/(.*)$" "/new/$1"
</code></pre>

<p>
Point each old address straight at its new one. A chain of redirects is slow, and search engines may stop following it.
</p>

<p>
Never redirect to an address that you take from the URL without a check. Others could use your site to send people somewhere dangerous.
</p>
