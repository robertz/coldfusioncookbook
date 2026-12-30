---
title: How do I get the primary key of a record added to the database?
date: July 15, 2008
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Database / SQL
permalink: entries/How-do-I-get-the-primary-key-of-a-record-added-to-the-database.html
entryid: 146
updated: December 30, 2026
tested: the CFML sample ran on Adobe ColdFusion 2023 with a Derby database. The others were checked against documentation only, or did not return a key with Derby
---

<h3>How do I get the primary key of a record added to the database?</h3>

<p>
Ask for the result of the insert. It has a <code>generatedKey</code> value when the database driver returns the new key, as the common ones do:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfquery datasource="myDatasource" result="info"&gt;
	INSERT INTO people (name, email)
	VALUES (
		&lt;cfqueryparam value="#form.name#" cfsqltype="varchar"&gt;,
		&lt;cfqueryparam value="#form.email#" cfsqltype="varchar"&gt;
	)
&lt;/cfquery&gt;
&lt;cfoutput&gt;The new ID is #info.generatedKey#.&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	queryExecute(
		"INSERT INTO people (name, email) VALUES (:name, :email)",
		{ name : form.name, email : form.email },
		{ datasource : "myDatasource", result : "info" }
	);
	writeOutput( "The new ID is #info.generatedKey#." );
&lt;/bx:script&gt;
</code></pre>

<p>
Never look the ID up afterwards with <code>SELECT MAX(id)</code>. If two people add a record at the same moment, one of them gets the wrong ID.
</p>

<p>
You can also ask the database for the value in the same statement. In SQL Server, that is an OUTPUT clause, and it also works when you insert several rows:
</p>

<pre><code class="language-markup">INSERT INTO people (name, email)
OUTPUT inserted.id
VALUES (:name, :email)
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>No key in the result:</b> some drivers do not return it. Derby did not when we tried it with BoxLang. Let the SQL return the value instead, as above.</li>
<li><b>Older code:</b> Adobe ColdFusion also sets a key that depends on the database, such as <code>identityCol</code> for SQL Server, <code>generated_key</code> for MySQL, <code>rowid</code> for Oracle, <code>syb_identity</code> for Sybase and <code>serial_col</code> for Informix. For Oracle it is the address of the row and not the ID. <code>generatedKey</code> saves you from having to know which.</li>
</ul>
