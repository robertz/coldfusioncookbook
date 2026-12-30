---
title: How can I store an image in a database?
date: July 8, 2008
author: Matt Evans
authorwebsite: http://www.matevans.co.uk/
categories:
- Database / SQL
- Images
permalink: entries/How-can-I-store-an-image-in-a-database.html
entryid: 144
updated: December 30, 2026
tested: the CFML insert ran on Adobe ColdFusion 2023 with a Derby database, and the image sample on Adobe ColdFusion 2023 and Lucee 6.2. The BoxLang sample was checked against documentation only
---

<h3>How can I store an image in a database?</h3>

<p>
Read the file as binary data and insert it into a column made for that, such as varbinary(max) in SQL Server or blob in most other databases. Pass the data as a query parameter with the blob type:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset imageData = fileReadBinary(expandPath("photo.jpg"))&gt;
&lt;cfquery datasource="myDatasource"&gt;
	INSERT INTO photos (fileName, mimeType, imageData)
	VALUES (
		&lt;cfqueryparam value="photo.jpg" cfsqltype="varchar"&gt;,
		&lt;cfqueryparam value="image/jpeg" cfsqltype="varchar"&gt;,
		&lt;cfqueryparam value="#imageData#" cfsqltype="blob"&gt;
	)
&lt;/cfquery&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	queryExecute(
		"INSERT INTO photos (fileName, mimeType, imageData) VALUES (:fileName, :mimeType, :imageData)",
		{
			fileName  : "photo.jpg",
			mimeType  : "image/jpeg",
			imageData : { value : fileReadBinary( expandPath( "photo.jpg" ) ), sqltype : "blob" }
		},
		{ datasource : "myDatasource" }
	);
&lt;/bx:script&gt;
</code></pre>

<p>
Store the file name and type as well, because you need the type to <a href="/entries/How-to-serve-pictures-from-a-database.html">show the picture again</a>.
</p>

<h4>A picture that is already in memory</h4>

<p>
If you changed the picture first, for example to make it smaller, you do not need to save it to a file. <code>imageGetBlob()</code> gives you the binary data:
</p>

<pre><code class="language-markup">&lt;cfset photo = imageRead(expandPath("photo.jpg"))&gt;
&lt;cfset imageResize(photo, 800, "")&gt;
&lt;cfset imageData = imageGetBlob(photo)&gt;
</code></pre>

<p>
Use <code>imageData</code> in the query as before.
</p>

<h4>Database or file</h4>

<p>
Think about whether the image belongs in the database at all. Keeping the file on disk or in cloud storage, and only its path in the database, makes for smaller backups and lets the web server deliver the picture. A database makes sense when the image must be saved in the same transaction as other data.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Image functions:</b> <code>imageGetBlob()</code> needs the image package in Adobe ColdFusion (<code>cfpm install image</code>), the image extension in Lucee and the bx-image module in BoxLang.</li>
<li><b>Adobe ColdFusion:</b> a datasource only returns the start of long binary values unless BLOB is turned on in its advanced settings. Turn it on, or large images come back cut off.</li>
</ul>
