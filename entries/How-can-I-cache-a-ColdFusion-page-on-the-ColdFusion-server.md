---
title: How can I cache a ColdFusion page on the ColdFusion server?
date: March 2, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-cache-a-ColdFusion-page-on-the-ColdFusion-server.html
entryid: 65
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I cache a ColdFusion page on the ColdFusion server?</h3>

<p>
Put the cache tag around the part of the page that takes long to build:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfcache action="cache" timespan="#createTimeSpan(0, 1, 0, 0)#"&gt;
	&lt;h2&gt;Most popular recipes&lt;/h2&gt;
	&lt;cfoutput&gt;Made at #timeFormat(now(), "HH:mm:ss")#&lt;/cfoutput&gt;
&lt;/cfcache&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:cache action="cache" timespan="#createTimeSpan( 0, 1, 0, 0 )#"&gt;
	&lt;h2&gt;Most popular recipes&lt;/h2&gt;
	&lt;bx:output&gt;Made at #timeFormat( now(), "HH:mm:ss" )#&lt;/bx:output&gt;
&lt;/bx:cache&gt;
</code></pre>

<p>
The first visitor waits for the code to run. For the next hour, everybody else gets the stored HTML.
</p>

<p>
Never put anything personal inside, such as a name or a shopping cart. The next visitor would see it. Keep those parts outside the tag.
</p>

<h4>Pages that depend on the address</h4>

<p>
Adobe ColdFusion and BoxLang keep one copy for the whole page, so recipe.cfm?id=2 would show what was stored for recipe.cfm?id=1. Give each version its own key. This works the same way on every engine:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfcache action="cache" key="recipe#val(url.id)#" timespan="#createTimeSpan(0, 1, 0, 0)#"&gt;
	&lt;cfoutput&gt;#encodeForHTML(recipe.title)#&lt;/cfoutput&gt;
&lt;/cfcache&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:cache action="cache" key="recipe#val( url.id )#" timespan="#createTimeSpan( 0, 1, 0, 0 )#"&gt;
	&lt;bx:output&gt;#encodeForHTML( recipe.title )#&lt;/bx:output&gt;
&lt;/bx:cache&gt;
</code></pre>

<h4>Caching data</h4>

<p>
To cache data and not HTML, <a href="/entries/How-can-ColdFusion-cache-a-database-query.html">cache the query</a> or keep the value in the application scope.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the caching package (<code>cfpm install caching</code>). It also accepts <code>&lt;cfcache action="serverCache"&gt;</code> without an end tag at the top of a page, which stores the whole page. Lucee does too.</li>
<li><b>Directory:</b> older code can name a folder for the stored pages with <code>directory</code>. Adobe ColdFusion 2023 accepts it, but it wrote no files there in our test. Lucee does. You only need it if you want to see or move the files.</li>
<li><b>Lucee:</b> keeps a copy for each query string by itself, even without a key.</li>
<li><b>BoxLang:</b> does not have the <code>serverCache</code> action yet in 1.20. Use the tag with a body, as here.</li>
</ul>
