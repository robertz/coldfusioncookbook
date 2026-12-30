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
tested: not run against a database server. The arguments of the Administrator API were compared with Adobe ColdFusion 2023, and the rest was checked against documentation only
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

<h4>For the whole server</h4>

<p>
A datasource in the application file only exists for that application. To create one for the whole server in Adobe ColdFusion, use its Administrator API. You have to log in as the administrator first:
</p>

<pre><code class="language-markup">&lt;cfscript&gt;
	createObject("component", "CFIDE.adminapi.administrator")
		.login(server.system.environment.CF_ADMIN_PASSWORD);

	createObject("component", "CFIDE.adminapi.datasource").setMSSQL(
		name = "store",
		host = "dbserver",
		port = "1433",
		database = "store",
		selectmethod = "direct",
		username = "webuser",
		password = server.system.environment.STORE_DB_PASSWORD
	);
&lt;/cfscript&gt;
</code></pre>

<p>
There is a method for each kind of database, such as <code>setMySQL5()</code> and <code>setPostGreSQL()</code>. The other settings of the administrator are arguments too, such as <code>maxconnections</code>, <code>timeout</code>, <code>pooling</code>, <code>disable_clob</code> and <code>disable_blob</code>. You can also allow or forbid SQL commands, for example with <code>drop = false</code>.
</p>

<p>
Run such a page once and then delete it. Do not leave it where visitors can open it.
</p>

<p>
For repeatable servers, <a href="https://cfconfig.ortusbooks.com/">CFConfig</a> can write the settings of all three engines from one JSON file.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Lucee:</b> its administrator shows the code to copy into Application.cfc when you save a datasource.</li>
<li><b>BoxLang:</b> install the module for your database first, such as bx-mssql or bx-mysql.</li>
</ul>
