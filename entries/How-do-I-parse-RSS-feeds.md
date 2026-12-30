---
title: How do I parse RSS feeds?
date: December 20, 2008
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Strings
permalink: entries/How-do-I-parse-RSS-feeds.html
entryid: 154
updated: December 30, 2026
tested: XML samples on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, and cffeed on Adobe ColdFusion 2023 and Lucee 6.2. The BoxLang feed module was checked against documentation only
---

<h3>How do I parse RSS feeds?</h3>

<p>
An RSS feed is XML, so <code>xmlParse()</code> can read it with nothing installed. This sample lists the title and link of each item:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset feed = xmlParse(fileRead(expandPath("news.xml")))&gt;
&lt;cfoutput&gt;
	&lt;h2&gt;#encodeForHTML(feed.rss.channel.title.xmlText)#&lt;/h2&gt;
	&lt;cfloop array="#xmlSearch(feed, "/rss/channel/item")#" index="item"&gt;
		&lt;a href="#encodeForHTMLAttribute(item.link.xmlText)#"&gt;#encodeForHTML(item.title.xmlText)#&lt;/a&gt;&lt;br&gt;
	&lt;/cfloop&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	feed = xmlParse( fileRead( expandPath( "news.xml" ) ) );
	for ( item in xmlSearch( feed, "/rss/channel/item" ) ) {
		writeOutput( '&lt;a href="#encodeForHTML( item.link.xmlText )#"&gt;#encodeForHTML( item.title.xmlText )#&lt;/a&gt;&lt;br&gt;' );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
This reads RSS 2. An Atom feed has other names, and a namespace that you must allow for in the search:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset feed = xmlParse(fileRead(expandPath("atom.xml")))&gt;
&lt;cfloop array="#xmlSearch(feed, "//*[local-name()='entry']")#" index="item"&gt;
	&lt;cfoutput&gt;#encodeForHTML(item.title.xmlText)#: #encodeForHTML(item.link.xmlAttributes.href)#&lt;br&gt;&lt;/cfoutput&gt;
&lt;/cfloop&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	feed = xmlParse( fileRead( expandPath( "atom.xml" ) ) );
	for ( item in xmlSearch( feed, "//*[local-name()='entry']" ) ) {
		writeOutput( "#encodeForHTML( item.title.xmlText )#: #encodeForHTML( item.link.xmlAttributes.href )#&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
For a feed on another site, fetch it first with <code>&lt;cfhttp&gt;</code> or <code>&lt;bx:http&gt;</code> and parse the text it returns. Links in a feed come from someone else, so check that they start with http before you print them.
</p>

<h4>Using the feed tag</h4>

<p>
<code>&lt;cffeed&gt;</code> understands the different kinds of RSS and Atom and returns them all in the same shape. It can also fetch the address for you:
</p>

<pre><code class="language-markup">&lt;cffeed action="read" source="#expandPath("news.xml")#" query="entries" properties="feedInfo"&gt;
&lt;cfoutput query="entries"&gt;#encodeForHTML(entries.title)#&lt;br&gt;&lt;/cfoutput&gt;
</code></pre>

<p>
With <code>name="feedData"</code> in place of <code>query</code>, you get a structure with everything in the feed. The items are then in <code>feedData.item</code> for RSS and in <code>feedData.entry</code> for Atom.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> <code>&lt;cffeed&gt;</code> needs the feed package. If it is missing, install it with the ColdFusion package manager: <code>cfpm install feed</code>.</li>
<li><b>BoxLang:</b> the free <a href="https://boxlang.ortusbooks.com/boxlang-framework/modularity/rss">bx-rss</a> module adds an <code>rss()</code> function and a <code>&lt;bx:feed&gt;</code> component.</li>
</ul>
