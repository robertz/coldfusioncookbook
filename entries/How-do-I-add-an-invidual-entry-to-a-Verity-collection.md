---
title: How do I add an invidual entry to a Verity collection?
date: April 18, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Full-Text Searching
permalink: entries/How-do-I-add-an-invidual-entry-to-a-Verity-collection.html
entryid: 84
updated: December 30, 2026
tested: no. The samples were checked against each engine's documentation
---

<h3>How do I add an invidual entry to a Verity collection?</h3>

<p>
Verity is no longer part of ColdFusion. Adobe ColdFusion now uses Apache Solr for full-text search, Lucee uses Apache Lucene through an extension, and BoxLang has a module that connects to a search server. The idea is the same in all three: you do not need to rebuild a collection to change one document.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<p>
Use <code>&lt;cfindex&gt;</code> with <code>action="update"</code> to add one file to a collection, or to replace it if it is already there:
</p>

<pre><code class="language-markup">&lt;cfindex action=&quot;update&quot; collection=&quot;docs&quot; type=&quot;file&quot; key=&quot;/var/docs/new.pdf&quot;&gt;
</code></pre>

<p>
If the file is later deleted, remove its entry to keep the collection in step:
</p>

<pre><code class="language-markup">&lt;cfindex action=&quot;delete&quot; collection=&quot;docs&quot; type=&quot;file&quot; key=&quot;/var/docs/new.pdf&quot;&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:index action=&quot;update&quot; collection=&quot;docs&quot; type=&quot;file&quot; key=&quot;/var/docs/new.pdf&quot; /&gt;

&lt;bx:index action=&quot;delete&quot; collection=&quot;docs&quot; key=&quot;/var/docs/new.pdf&quot; /&gt;
</code></pre>

<p>
Use the same key to delete a document as you did to add it.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> search needs the search package. If it is missing, install it with the ColdFusion package manager: <code>cfpm install search</code>. The Solr service must also be running.</li>
<li><b>Lucee:</b> install the Search extension. See Lucee's <a href="https://docs.lucee.org/recipes/lucene-search.html">Lucene extension guide</a> for the version that suits your release.</li>
<li><b>BoxLang:</b> the <a href="https://boxlang.ortusbooks.com/boxlang-+-++/modules/bx-search">bx-search</a> module needs a BoxLang+ subscription, with a limited trial, and an Elasticsearch, OpenSearch or Solr server.</li>
<li><b>Old collections:</b> a Verity collection cannot be carried over. Create a new collection and index the documents again.</li>
</ul>
