---
title: How do I connect to a Progress Database
date: January 8, 2007
author: Joe Hammond
authorwebsite: 
categories:
- Database / SQL
permalink: entries/How-do-I-connect-to-a-Progress-Database.html
entryid: 125
updated: December 30, 2026
tested: no. The samples show the settings only, because they need a Progress OpenEdge server
---

<h3>How do I connect to a Progress Database</h3>

<p>
The Progress database is now called Progress OpenEdge, and it comes with a normal JDBC driver. You no longer need to install the Progress client on the web server.
</p>

<ul>
<li>Get the driver file, openedge.jar, from your OpenEdge installation.</li>
<li>Put it where your engine looks for Java libraries, as described in the notes below, and restart the server.</li>
<li>Make sure the database has a broker that accepts SQL connections, and note its port.</li>
<li>Create a user with SQL rights. The rights of the 4GL (ABL) side do not carry over.</li>
</ul>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<p>
In the administrator, add a datasource of the type "Other" with these values:
</p>

<pre><code class="language-markup">JDBC URL:     jdbc:datadirect:openedge://dbserver:5555;databaseName=sales
Driver class: com.ddtek.jdbc.openedge.OpenEdgeDriver
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	sales = {
		class            : "com.ddtek.jdbc.openedge.OpenEdgeDriver",
		connectionString : "jdbc:datadirect:openedge://dbserver:5555;databaseName=sales",
		username         : "webuser",
		password         : getSystemSetting( "SALES_PASSWORD" )
	};
	customers = queryExecute( "SELECT CustNum, Name FROM PUB.Customer", {}, { datasource : sales } );
&lt;/bx:script&gt;
</code></pre>

<p>
Tables made on the ABL side live in the PUB schema, so write PUB.Customer in your SQL.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Where the driver goes:</b> cfusion/lib in Adobe ColdFusion, and the lib folder of the server in Lucee and BoxLang.</li>
<li><b>Text longer than the column:</b> ABL lets a value be longer than the column's defined width, and SQL then refuses to read it. The dbtool utility that comes with OpenEdge can fix the widths.</li>
</ul>
