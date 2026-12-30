---
title: How to serve pictures from a database
date: May 29, 2007
author: Philippe Randour
authorwebsite: http://www.randour.net
categories:
- Display and Layout
permalink: entries/How-to-serve-pictures-from-a-database.html
entryid: 130
updated: December 30, 2026
tested: sending the picture ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. The query was checked against documentation only
---

<h3>How to serve pictures from a database</h3>

<p>
Make a page that reads the picture and sends it as an image. This is picture.cfm, or picture.bxm in BoxLang:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfparam name="url.id" type="integer"&gt;
&lt;cfquery name="employee" datasource="myDatasource"&gt;
	SELECT picture
	FROM employee
	WHERE id = &lt;cfqueryparam value="#url.id#" cfsqltype="integer"&gt;
&lt;/cfquery&gt;

&lt;cfif employee.recordCount&gt;
	&lt;cfcontent type="image/jpeg" variable="#employee.picture#"&gt;
&lt;cfelse&gt;
	&lt;cfheader statusCode="404"&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	param name="url.id" type="integer";
	employee = queryExecute(
		"SELECT picture FROM employee WHERE id = :id",
		{ id: { value: url.id, sqltype: "integer" } },
		{ datasource: "myDatasource" }
	);

	if ( employee.recordCount ) {
		bx:content type="image/jpeg" variable=employee.picture;
	} else {
		bx:header statusCode="404";
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The type must match the picture: <code>image/jpeg</code>, <code>image/png</code>, <code>image/gif</code> or <code>image/webp</code>. If you store different kinds, save the type in a column of its own when the picture is uploaded, and use that column here.
</p>

<p>
Use that page as the address of the image:
</p>

<pre><code class="language-markup">&lt;img src="picture.cfm?id=100" alt="Photo of Ann Lee"&gt;
</code></pre>

<p>
A suitable table in SQL Server looks like this:
</p>

<pre><code class="language-markup">CREATE TABLE employee (
	id        INT IDENTITY PRIMARY KEY,
	firstName VARCHAR(50) NOT NULL,
	lastName  VARCHAR(50) NOT NULL,
	picture   VARBINARY(MAX) NULL
)
</code></pre>

<p>
Never put <code>#url.id#</code> directly in the SQL. The parameter keeps attackers from adding their own SQL to it.
</p>

<p>
Every picture now costs a request to your engine and a query. For more than a few, keep the pictures as files and store only the name in the database.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> if pictures arrive cut off, turn on "Enable binary large object retrieval (BLOB)" for the datasource in the administrator.</li>
</ul>
