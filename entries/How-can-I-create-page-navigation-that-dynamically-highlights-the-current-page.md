---
title: How can I create page navigation that dynamically highlights the current page?
date: November 24, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Miscellaneous
permalink: entries/How-can-I-create-page-navigation-that-dynamically-highlights-the-current-page.html
entryid: 120
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I create page navigation that dynamically highlights the current page?</h3>

<p>
Keep the menu in an array, loop over it, and compare each address with the page that is running:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset menu = [
	{ "label": "Home", "link": "/index.cfm" },
	{ "label": "About us", "link": "/about.cfm" },
	{ "label": "Products", "link": "/products.cfm" }
]&gt;
&lt;cfoutput&gt;
&lt;nav&gt;
	&lt;cfloop array="#menu#" index="item"&gt;
		&lt;a href="#item.link#"&lt;cfif item.link eq cgi.script_name&gt; aria-current="page"&lt;/cfif&gt;&gt;#item.label#&lt;/a&gt;
	&lt;/cfloop&gt;
&lt;/nav&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	menu = [
		{ "label": "Home", "link": "/index.bxm" },
		{ "label": "About us", "link": "/about.bxm" },
		{ "label": "Products", "link": "/products.bxm" }
	];
&lt;/bx:script&gt;
&lt;bx:output&gt;
&lt;nav&gt;
	&lt;bx:loop array="#menu#" index="item"&gt;
		&lt;a href="#item.link#"&lt;bx:if item.link == cgi.script_name&gt; aria-current="page"&lt;/bx:if&gt;&gt;#item.label#&lt;/a&gt;
	&lt;/bx:loop&gt;
&lt;/nav&gt;
&lt;/bx:output&gt;
</code></pre>

<p>
The attribute <code>aria-current="page"</code> tells screen readers which page this is. You can use it in your style sheet as well, so there is no need for an extra class:
</p>

<pre><code class="language-markup">&lt;style&gt;
	nav a[aria-current="page"] { font-weight: bold; text-decoration: none; }
&lt;/style&gt;
</code></pre>

<p>
If you cannot change the style sheet, put the name in bold directly, as the first version of this entry did:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
	&lt;cfloop array="#menu#" index="item"&gt;
		&lt;a href="#item.link#"&gt;&lt;cfif item.link eq cgi.script_name&gt;&lt;b&gt;#item.label#&lt;/b&gt;&lt;cfelse&gt;#item.label#&lt;/cfif&gt;&lt;/a&gt;
	&lt;/cfloop&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
	&lt;bx:loop array="#menu#" index="item"&gt;
		&lt;a href="#item.link#"&gt;&lt;bx:if item.link == cgi.script_name&gt;&lt;b&gt;#item.label#&lt;/b&gt;&lt;bx:else&gt;#item.label#&lt;/bx:if&gt;&lt;/a&gt;
	&lt;/bx:loop&gt;
&lt;/bx:output&gt;
</code></pre>

<h4>A whole section</h4>

<p>
To highlight a whole section, compare the first folder of the address:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset currentSection = listFirst(cgi.script_name, "/")&gt;
&lt;cfoutput&gt;#encodeForHTML(currentSection)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set currentSection = listFirst( cgi.script_name, "/" )&gt;
&lt;bx:output&gt;#encodeForHTML( currentSection )#&lt;/bx:output&gt;
</code></pre>

<p>
For a page such as /products/list.cfm this gives products.
</p>
