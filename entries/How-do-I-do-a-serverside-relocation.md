---
title: How do I do a server-side relocation?
date: February 19, 2006
author: Hal Helms
authorwebsite: http://halhelms.com/
categories:
- Miscellaneous
permalink: entries/How-do-I-do-a-serverside-relocation.html
entryid: 59
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I do a server-side relocation?</h3>

<p>
Use the <code>forward()</code> method of the page context. The engine stops the current page and runs the other one, and the browser does not notice:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset getPageContext().forward("/thanks.cfm")&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set getPageContext().forward( "/thanks.bxm" )&gt;
</code></pre>

<p>
The address in the browser stays the same. Nothing after this line is run, and anything the first page printed is thrown away. The path must be inside the same web site.
</p>

<p>
The other page gets the same form and URL values, but none of the variables you made. Put those in the <code>request</code> scope.
</p>

<p>
The usual way to send somebody to another page is a redirect. The browser then asks for the new address, and shows it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cflocation url="/thanks.cfm" addToken="false"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set location( url = "/thanks.bxm", addToken = false )&gt;
</code></pre>

<p>
Which one to use:
</p>

<ul>
<li>After a form was saved, use a redirect. If somebody reloads the page, the form is not sent again.</li>
<li>For an address that has changed, use a <a href="/entries/How-do-I-make-a--redirect-permanently-from-url-to-url.html">permanent redirect</a>.</li>
<li>Forward if the visitor should keep seeing the first address.</li>
</ul>

<p>
If you only want to reuse some code, <code>&lt;cfinclude&gt;</code> or <code>&lt;bx:include&gt;</code> is simpler than either of them.
</p>
