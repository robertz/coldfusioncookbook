---
title: How do I get the SQL used to generate a query?
date: May 20, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Database / SQL
permalink: entries/How-do-I-get-the-SQL-used-to-generate-a-query.html
entryid: 90
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, against in-memory data rather than a database server
---

<h3>How do I get the SQL used to generate a query?</h3>

<p>
Ask for the result of the query. It is a structure that holds the SQL that was run and an array of the parameter values:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset search = "e"&gt;
&lt;cfquery name="found" datasource="myDatasource" result="info"&gt;
	SELECT id
	FROM artists
	WHERE lastname LIKE &lt;cfqueryparam value="%#search#%" cfsqltype="varchar"&gt;
&lt;/cfquery&gt;
&lt;cfoutput&gt;
#encodeForHTML(info.sql)#&lt;br&gt;
#encodeForHTML(serializeJSON(info.sqlParameters))#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	search = "e";
	found  = queryExecute(
		"SELECT id FROM artists WHERE lastname LIKE :search",
		{ search : "%#search#%" },
		{ datasource : "myDatasource", result : "info" }
	);
	writeOutput( encodeForHTML( info.sql ) &amp; "&lt;br&gt;" );
	writeOutput( encodeForHTML( jsonSerialize( info.sqlParameters ) ) );
&lt;/bx:script&gt;
</code></pre>

<p>
Adobe ColdFusion and Lucee show a question mark in the SQL for each parameter. BoxLang fills the values in, so you can read the statement as it stands.
</p>

<p>
The result also has <code>recordCount</code>, <code>cached</code> and <code>executionTime</code>, the time in milliseconds.
</p>

<p>
<code>queryExecute()</code> works the same way in CFML. For a quick look while you develop, dump the result with <code>&lt;cfdump&gt;</code> or <code>&lt;bx:dump&gt;</code>. Do not leave that on a public page.
</p>
