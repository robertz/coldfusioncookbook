---
title: How can ColdFusion cache a database query?
date: March 8, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-ColdFusion-cache-a-database-query.html
entryid: 71
updated: December 30, 2026
tested: Adobe ColdFusion 2023 and BoxLang 1.20 with a Derby database, and Lucee 6.2 with in-memory data
---

<h3>How can ColdFusion cache a database query?</h3>

<p>
Say how long the engine may keep the result. As long as the result is fresh, it comes from memory and the database is not asked:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfquery name="recipes" datasource="myDatasource"
	cachedWithin="#createTimeSpan(0, 1, 0, 0)#" result="info"&gt;
	SELECT id, title
	FROM recipes
	ORDER BY title
&lt;/cfquery&gt;
&lt;cfoutput&gt;From the cache: #info.cached#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	recipes = queryExecute(
		"SELECT id, title FROM recipes ORDER BY title",
		{},
		{
			datasource: "myDatasource",
			cache: true,
			cacheTimeout: createTimeSpan( 0, 1, 0, 0 ),
			result: "info"
		}
	);
	writeOutput( "From the cache: #info.cached#" );
&lt;/bx:script&gt;
</code></pre>

<p>
<code>createTimeSpan()</code> takes days, hours, minutes and seconds, so this keeps the result for an hour.
</p>

<p>
The engine recognizes a query by its SQL, its parameters and its datasource. If you search with ten different words, you get ten cached results. That is fine for a list of countries, but not for a search box with endless possible words.
</p>

<p>
Good candidates are queries that run often, change little and are the same for everybody. Do not cache things that must be right at every moment, such as the number of items in stock.
</p>

<p>
In CFML there is also <code>cachedAfter</code>. It takes a date, and uses the cache only if the result was read after that moment. This is useful for data that changes at a known time, such as a price list that arrives every night:
</p>

<pre><code class="language-markup">&lt;cfquery name="prices" datasource="myDatasource" cachedAfter="#createDateTime(2026, 12, 30, 2, 0, 0)#"&gt;
	SELECT id, price
	FROM products
&lt;/cfquery&gt;
</code></pre>

<p>
If the data changes, you can <a href="/entries/How-can-I-clear-the-cache-of-a-recordset-created-with-ltcfquerygt.html">clear the cached result</a>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the caching package (<code>cfpm install caching</code>). The administrator limits how many queries are kept.</li>
<li><b>BoxLang:</b> use <code>cache</code> and <code>cacheTimeout</code>. In our test with 1.20, <code>cachedWithin</code> had no effect.</li>
</ul>
