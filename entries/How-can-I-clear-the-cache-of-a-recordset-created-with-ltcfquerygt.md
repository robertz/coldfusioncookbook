---
title: How can I clear the cache of a recordset created with <cfquery>?
date: March 9, 2006
author: Brian Moss
authorwebsite: 
categories:
- Caching
permalink: entries/How-can-I-clear-the-cache-of-a-recordset-created-with-ltcfquerygt.html
entryid: 72
updated: December 30, 2026
tested: Adobe ColdFusion 2023 and BoxLang 1.20 with a Derby database, and Lucee 6.2 with in-memory data
---

<h3>How can I clear the cache of a recordset created with &lt;cfquery&gt;?</h3>

<p>
In CFML, run the same query again with a time span of zero. That throws the stored result away:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfquery name="recipes" datasource="myDatasource" cachedWithin="#createTimeSpan(0, 0, 0, 0)#"&gt;
	SELECT id, title
	FROM recipes
	ORDER BY title
&lt;/cfquery&gt;
</code></pre>

<h4>BoxLang</h4>

<p>
In BoxLang, give the query a key when you cache it. Later you can remove that key:
</p>

<pre><code class="language-markup">&lt;bx:script&gt;
	recipes = queryExecute(
		"SELECT id, title FROM recipes ORDER BY title",
		{},
		{
			datasource: "myDatasource",
			cache: true,
			cacheKey: "allRecipes",
			cacheTimeout: createTimeSpan( 0, 3, 0, 0 )
		}
	);

	cache().clear( "allRecipes" );
&lt;/bx:script&gt;
</code></pre>

<p>
Do this right after the code that changes the data, and only once the change is saved. If you use a transaction, clear the cache after it ends. Otherwise another request could store the old data again.
</p>

<p>
In CFML the SQL must be exactly the same as before, including spaces and line breaks. Put the query in a function with the time span as an argument, so that there is only one copy of it:
</p>

<pre><code class="language-markup">&lt;cffunction name="getRecipes" returntype="query" output="false"&gt;
	&lt;cfargument name="keepFor" default="#createTimeSpan(0, 3, 0, 0)#"&gt;
	&lt;cfquery name="local.recipes" datasource="myDatasource" cachedWithin="#arguments.keepFor#"&gt;
		SELECT id, title FROM recipes ORDER BY title
	&lt;/cfquery&gt;
	&lt;cfreturn local.recipes&gt;
&lt;/cffunction&gt;

&lt;cfset getRecipes(createTimeSpan(0, 0, 0, 0))&gt;
</code></pre>

<p>
Older code, such as the first version of this entry, uses a negative time span, <code>createTimeSpan(0, 0, 0, -1)</code>. In our test that worked in Lucee. In Adobe ColdFusion 2023 it read the new data once, but the next cached call got the old data again. Change it to zero.
</p>

<p>
To clear all cached queries at once in CFML, use <code>&lt;cfobjectcache action="clear"&gt;</code>. That affects every application on the server.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the caching package (<code>cfpm install caching</code>). You can also give a query a name with <code>cacheID</code>, and remove it with <code>cacheRemove("allRecipes", false, "QUERY")</code>. Without the name of the region, QUERY, it is not removed. After a time span of zero, <code>result.cached</code> still said true in our test, but the data was new.</li>
</ul>
