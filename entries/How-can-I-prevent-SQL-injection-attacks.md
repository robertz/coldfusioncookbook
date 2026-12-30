---
title: How can I prevent SQL injection attacks?
date: January 19, 2006
author: James Holmes
authorwebsite: http://jr-holmes.coldfusionjournal.com/
categories:
- Database / SQL
permalink: entries/How-can-I-prevent-SQL-injection-attacks.html
entryid: 36
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, against in-memory queries rather than a database server
---

<h3>How can I prevent SQL injection attacks?</h3>

<p>
SQL injection happens when text from a request becomes part of the SQL itself. An attacker can then change what the query does: read other people's records, get past a login, or delete data.
</p>

<p>
Prevent it by never putting request values straight into SQL. Pass them as query parameters instead. The database receives them separately from the SQL, so they are always treated as data.
</p>

<p>
This query is unsafe. If the id in the URL is "1 OR 1=1", it returns every user:
</p>

<pre><code class="language-markup">&lt;cfquery name=&quot;findUser&quot; datasource=&quot;myDatasource&quot;&gt;
	SELECT id, username
	FROM users
	WHERE id = #url.id#
&lt;/cfquery&gt;
</code></pre>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfquery name=&quot;findUser&quot; datasource=&quot;myDatasource&quot;&gt;
	SELECT id, username
	FROM users
	WHERE id = &lt;cfqueryparam value=&quot;#url.id#&quot; cfsqltype=&quot;integer&quot;&gt;
&lt;/cfquery&gt;
</code></pre>

<p>
The same query in script:
</p>

<pre><code class="language-markup">&lt;cfscript&gt;
	findUser = queryExecute(
		&quot;SELECT id, username FROM users WHERE id = :id&quot;,
		{ id: { value: url.id, cfsqltype: &quot;integer&quot; } },
		{ datasource: &quot;myDatasource&quot; }
	);
&lt;/cfscript&gt;
</code></pre>

<p>
For text, use the type varchar. Do not put quotes around the parameter:
</p>

<pre><code class="language-markup">&lt;cfquery name=&quot;findUser&quot; datasource=&quot;myDatasource&quot;&gt;
	SELECT id, passwordHash
	FROM users
	WHERE username = &lt;cfqueryparam value=&quot;#form.username#&quot; cfsqltype=&quot;varchar&quot;&gt;
&lt;/cfquery&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	findUser = queryExecute(
		&quot;SELECT id, username FROM users WHERE id = :id&quot;,
		{ id : { value : url.id, sqltype : &quot;integer&quot; } },
		{ datasource : &quot;myDatasource&quot; }
	);
&lt;/bx:script&gt;
</code></pre>

<p>
For text, use <code>sqltype : "varchar"</code>.
</p>

<p>
BoxLang templates can also use <code>&lt;bx:query&gt;</code> with <code>&lt;bx:queryparam value="#url.id#" sqltype="integer"&gt;</code>.
</p>

<p>
Because the type is integer, a value such as "1 OR 1=1" now causes an error before the query runs. For an IN clause, add <code>list="true"</code> to the parameter and pass a comma-separated list.
</p>

<p>
The first version of this entry compared a user name and a password in one query. Do not store passwords in a form that you can compare like that. <a href="/entries/How-can-I-validate-a-password-to-make-sure-it-contains-numbers-and-letters-and-is-at-least-X-characters-long.html">Save a hash</a> and check it in your code.
</p>

<p>
Parameters only work for values. If a request chooses a table, a column or a sort order, compare it with a list of allowed names first.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Quoted strings:</b> all three engines double the single quotes in a variable inside a query tag, which stops the simplest attacks on text values. It does nothing for numbers, as the first example shows, so do not rely on it.</li>
<li><b>Type names:</b> older CFML uses names such as <code>cf_sql_integer</code>. They still work, and the short names used here work in both CFML engines.</li>
</ul>
