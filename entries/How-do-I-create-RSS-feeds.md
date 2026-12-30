---
title: How do I create RSS feeds?
date: December 20, 2008
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Strings
permalink: entries/How-do-I-create-RSS-feeds.html
entryid: 155
updated: December 30, 2026
tested: XML samples on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, and cffeed on Adobe ColdFusion 2023 and Lucee 6.2. The BoxLang feed module was checked against documentation only
---

<h3>How do I create RSS feeds?</h3>

<p>
An RSS feed is a small XML document, so you can write it yourself with nothing installed. Use <code>xmlFormat()</code> on every value, because an unescaped &amp; or &lt; makes the whole feed unreadable.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset entries = queryNew("title,link,body,posted", "varchar,varchar,varchar,timestamp", [
	["Fish &amp; chips", "https://www.example.com/1", "A classic.", createDateTime(2026, 3, 5, 21, 0, 0)],
	["Soup", "https://www.example.com/2", "Good in winter.", createDateTime(2026, 1, 9, 8, 30, 0)]
])&gt;
&lt;cfsavecontent variable="feed"&gt;&lt;cfoutput&gt;&lt;?xml version="1.0" encoding="utf-8"?&gt;
&lt;rss version="2.0"&gt;
	&lt;channel&gt;
		&lt;title&gt;My feed&lt;/title&gt;
		&lt;link&gt;https://www.example.com&lt;/link&gt;
		&lt;description&gt;About my site&lt;/description&gt;
		&lt;cfloop query="entries"&gt;
		&lt;item&gt;
			&lt;title&gt;#xmlFormat(entries.title)#&lt;/title&gt;
			&lt;link&gt;#xmlFormat(entries.link)#&lt;/link&gt;
			&lt;guid&gt;#xmlFormat(entries.link)#&lt;/guid&gt;
			&lt;pubDate&gt;#getHttpTimeString(entries.posted)#&lt;/pubDate&gt;
			&lt;description&gt;#xmlFormat(entries.body)#&lt;/description&gt;
		&lt;/item&gt;
		&lt;/cfloop&gt;
	&lt;/channel&gt;
&lt;/rss&gt;&lt;/cfoutput&gt;&lt;/cfsavecontent&gt;
&lt;cfcontent type="application/rss+xml; charset=utf-8" reset="true"&gt;&lt;cfoutput&gt;#trim(feed)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set entries = queryNew( "title,link,body,posted", "varchar,varchar,varchar,timestamp", [
	[ "Fish &amp; chips", "https://www.example.com/1", "A classic.", createDateTime( 2026, 3, 5, 21, 0, 0 ) ],
	[ "Soup", "https://www.example.com/2", "Good in winter.", createDateTime( 2026, 1, 9, 8, 30, 0 ) ]
] )&gt;
&lt;bx:savecontent variable="feed"&gt;&lt;bx:output&gt;&lt;?xml version="1.0" encoding="utf-8"?&gt;
&lt;rss version="2.0"&gt;
	&lt;channel&gt;
		&lt;title&gt;My feed&lt;/title&gt;
		&lt;link&gt;https://www.example.com&lt;/link&gt;
		&lt;description&gt;About my site&lt;/description&gt;
		&lt;bx:loop query="entries"&gt;
		&lt;item&gt;
			&lt;title&gt;#xmlFormat( entries.title )#&lt;/title&gt;
			&lt;link&gt;#xmlFormat( entries.link )#&lt;/link&gt;
			&lt;guid&gt;#xmlFormat( entries.link )#&lt;/guid&gt;
			&lt;pubDate&gt;#getHttpTimeString( entries.posted )#&lt;/pubDate&gt;
			&lt;description&gt;#xmlFormat( entries.body )#&lt;/description&gt;
		&lt;/item&gt;
		&lt;/bx:loop&gt;
	&lt;/channel&gt;
&lt;/rss&gt;&lt;/bx:output&gt;&lt;/bx:savecontent&gt;
&lt;bx:content type="application/rss+xml; charset=utf-8" reset="true"&gt;&lt;bx:output&gt;#trim( feed )#&lt;/bx:output&gt;
</code></pre>

<p>
<code>getHttpTimeString()</code> writes the date the way RSS wants it, in GMT.
</p>

<h4>Using the feed tag</h4>

<p>
In CFML, <code>&lt;cffeed&gt;</code> can build the XML from a query. The columnMap attribute matches your column names to the names the tag expects:
</p>

<pre><code class="language-markup">&lt;cfset feedInfo = {
	version: "rss_2.0",
	title: "My feed",
	link: "https://www.example.com",
	description: "About my site"
}&gt;
&lt;cfset columns = { title: "title", rsslink: "link", content: "body", publisheddate: "posted" }&gt;
&lt;cffeed action="create" query="#entries#" properties="#feedInfo#" columnMap="#columns#" xmlVar="feed"&gt;
</code></pre>

<p>
To save the feed as a file, add <code>outputFile="#expandPath("/feed.xml")#"</code> and <code>overwrite="true"</code>. Your web server can then send it without running any code.
</p>

<p>
For an Atom feed, change the two structures. The query and the tag stay the same:
</p>

<pre><code class="language-markup">&lt;cfset feedInfo = {
	version: "atom_1.0",
	title: { value: "My feed" },
	id: "https://www.example.com/",
	updated: now()
}&gt;
&lt;cfset columns = { title: "title", linkhref: "link", id: "link", content: "body", updateddate: "posted" }&gt;
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>Dates of the entries:</b> in our test, <code>&lt;cffeed&gt;</code> in Adobe ColdFusion wrote the local time but marked it as GMT. <code>dateConvert()</code> made no difference. What helped was to fill the column with text from <code>getHttpTimeString()</code>, as in the first sample. Lucee converts dates itself.</li>
<li><b>Adobe ColdFusion:</b> <code>&lt;cffeed&gt;</code> needs the feed package. If it is missing, install it with the ColdFusion package manager: <code>cfpm install feed</code>.</li>
<li><b>BoxLang:</b> the free <a href="https://boxlang.ortusbooks.com/boxlang-framework/modularity/rss">bx-rss</a> module adds a <code>&lt;bx:feed&gt;</code> component that creates RSS and Atom feeds.</li>
</ul>
