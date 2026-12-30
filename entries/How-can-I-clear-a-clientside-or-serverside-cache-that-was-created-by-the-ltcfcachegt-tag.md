---
title: How can I clear a client-side or server-side cache that was created by the <cfcache> tag?
date: March 7, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-clear-a-clientside-or-serverside-cache-that-was-created-by-the-ltcfcachegt-tag.html
entryid: 70
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I clear a client-side or server-side cache that was created by the &lt;cfcache&gt; tag?</h3>

<p>
Use the flush action of the same tag. It removes the stored pages from the server:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfcache action="flush"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:cache action="flush"&gt;
</code></pre>

<p>
The next visitor makes the engine build the page again.
</p>

<p>
In CFML you can limit it to some pages with <code>expireURL</code>. The star stands for any text:
</p>

<pre><code class="language-markup">&lt;cfcache action="flush" expireURL="*recipe.cfm*"&gt;
</code></pre>

<p>
Run this in the code that saves a change, so that visitors see the new version at once. Clearing everything is simple and safe, but makes a busy site slow for a moment.
</p>

<h4>The copy in the browser</h4>

<p>
You cannot clear that from the server. The browser does not ask you again until its copy is too old. What you can do:
</p>

<ul>
<li>use short times for pages that change</li>
<li>change the address, for example by adding a version, as in site.css?v=2</li>
<li>ask people to reload the page, if there is no other way</li>
</ul>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the caching package (<code>cfpm install caching</code>). The plain flush does not remove a copy that was stored with a <code>key</code>. Name the key for that, as in <code>&lt;cfcache action="flush" key="recipe5"&gt;</code>.</li>
<li><b>Lucee:</b> a flush with a <code>key</code> removed every stored page in our test, and not only that one. <code>expireURL</code> does not find copies that were stored with a key.</li>
<li><b>Directory:</b> if a page was stored with a <code>directory</code>, use the same one with the flush action, as in <code>&lt;cfcache action="flush" directory="C:/cache"&gt;</code>. That worked in Adobe ColdFusion and Lucee.</li>
<li><b>BoxLang:</b> 1.20 ignores the pattern in <code>expireURL</code> and removes everything.</li>
</ul>
