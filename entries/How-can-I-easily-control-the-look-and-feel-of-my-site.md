---
title: How can I easily control the look and feel of my site?
date: July 3, 2008
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Display and Layout
permalink: entries/How-can-I-easily-control-the-look-and-feel-of-my-site.html
entryid: 142
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I easily control the look and feel of my site?</h3>

<p>
Put the layout in one file, and wrap every page in it. A file used as a custom tag runs twice, once at the start tag and once at the end tag. This is layout.cfm, or layout.bxm in BoxLang:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif thisTag.executionMode eq "start"&gt;
	&lt;cfparam name="attributes.title" default="My site"&gt;
	&lt;!DOCTYPE html&gt;
	&lt;html lang="en"&gt;
	&lt;head&gt;
		&lt;title&gt;&lt;cfoutput&gt;#encodeForHTML(attributes.title)#&lt;/cfoutput&gt;&lt;/title&gt;
		&lt;link rel="stylesheet" href="/site.css"&gt;
	&lt;/head&gt;
	&lt;body&gt;
&lt;cfelse&gt;
	&lt;footer&gt;Contact us at help@example.com&lt;/footer&gt;
	&lt;/body&gt;
	&lt;/html&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:if thisComponent.executionMode == "start"&gt;
	&lt;bx:param name="attributes.title" default="My site"&gt;
	&lt;!DOCTYPE html&gt;
	&lt;html lang="en"&gt;
	&lt;head&gt;
		&lt;title&gt;&lt;bx:output&gt;#encodeForHTML( attributes.title )#&lt;/bx:output&gt;&lt;/title&gt;
		&lt;link rel="stylesheet" href="/site.css"&gt;
	&lt;/head&gt;
	&lt;body&gt;
&lt;bx:else&gt;
	&lt;footer&gt;Contact us at help@example.com&lt;/footer&gt;
	&lt;/body&gt;
	&lt;/html&gt;
&lt;/bx:if&gt;
</code></pre>

<p>
A page then looks like this:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfmodule template="layout.cfm" title="About us"&gt;
	&lt;p&gt;This is my page.&lt;/p&gt;
&lt;/cfmodule&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:component template="layout.bxm" title="About us"&gt;
	&lt;p&gt;This is my page.&lt;/p&gt;
&lt;/bx:component&gt;
</code></pre>

<p>
To change the header or footer of the whole site, you change one file. Keep colors, fonts and spacing in a style sheet.
</p>

<p>
Frameworks such as <a href="https://coldbox.org/">ColdBox</a> have layouts built in. They are worth a look for anything larger than a few pages.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>BoxLang:</b> the structure is called <code>thisComponent</code>. In CFML it is <code>thisTag</code>.</li>
<li><b>Adobe ColdFusion and Lucee:</b> if layout.cfm is in the same folder or in a custom tag folder, you can also write <code>&lt;cf_layout title="About us"&gt;</code>.</li>
</ul>
