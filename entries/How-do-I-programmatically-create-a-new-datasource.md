---
title: How do I programmatically create a new datasource?
date: February 15, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Database / SQL
- Miscellaneous
permalink: entries/How-do-I-programmatically-create-a-new-datasource.html
entryid: 128
updated: December 30, 2026
tested: no. The samples need a database server and were checked against documentation only
---

<h3>How do I programmatically create a new datasource?</h3>

<p>
The simplest way is to define the datasource in your application file. It travels with your code, and no administrator password is needed:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	this.name = "store";
	this.datasources["store"] = {
		driver: "MSSQLServer",
		host: "dbserver",
		port: 1433,
		database: "store",
		username: "webuser",
		password: server.system.environment.STORE_DB_PASSWORD
	};
	this.datasource = "store";
}
</code></pre>

<p>
This is the Adobe ColdFusion form, in Application.cfc. Lucee uses a Java class and a connection string instead:
</p>

<pre><code class="language-markup">	this.datasources["store"] = {
		class: "com.microsoft.sqlserver.jdbc.SQLServerDriver",
		connectionString: "jdbc:sqlserver://dbserver:1433;databaseName=store",
		username: "webuser",
		password: server.system.environment.STORE_DB_PASSWORD
	};
</code></pre>

<h4>BoxLang</h4>

<p>
In Application.bx:
</p>

<pre><code class="language-markup">class {
	this.name = "store";
	this.datasources[ "store" ] = {
		driver   : "mssql",
		host     : "dbserver",
		port     : 1433,
		database : "store",
		username : "webuser",
		password : getSystemSetting( "STORE_DB_PASSWORD" )
	};
	this.datasource = "store";
}
</code></pre>

<p>
Keep the password out of the code, as these samples do by reading it from an environment variable. Use a database account that can only do what the application needs, not sa.
</p>

<p>
To create a datasource for the whole server in Adobe ColdFusion, use its Administrator API, the component CFIDE.adminapi.datasource, which needs the administrator password. For repeatable servers, <a href="https://cfconfig.ortusbooks.com/">CFConfig</a> can write the settings of all three engines from one JSON file.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Lucee:</b> its administrator shows the code to copy into Application.cfc when you save a datasource.</li>
<li><b>BoxLang:</b> install the module for your database first, such as bx-mssql or bx-mysql.</li>
</ul>
