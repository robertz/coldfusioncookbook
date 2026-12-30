---
title: Is it possible to connect to an Access database on another server?
date: June 19, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Database / SQL
permalink: entries/Is-it-possible-to-connect-to-an-Access-database-on-another-server.html
entryid: 131
updated: December 30, 2026
tested: no. The sample needs an Access file and a driver, and was checked against documentation only
---

<h3>Is it possible to connect to an Access database on another server?</h3>

<p>
Yes, if the server can read the file over the network, but it is slow and fragile. An Access database is a file, not a server, so every query pulls data across the network, and a dropped connection can damage the file. For a web site, move the data to a real database server such as SQL Server or PostgreSQL. Microsoft offers a free <a href="https://learn.microsoft.com/en-us/sql/ssma/access/sql-server-migration-assistant-for-access-accesstosql">migration assistant for Access</a>.
</p>

<p>
If you still have to read the file, use <a href="https://github.com/spannm/ucanaccess">UCanAccess</a>, an open source JDBC driver that needs neither Windows nor Access. Older instructions rely on the ODBC bridge in Java, which was removed in Java 8.
</p>

<p>
Put the driver's jar files where your engine looks for Java libraries, then set up a datasource with these values:
</p>

<pre><code class="language-markup">Driver class: net.ucanaccess.jdbc.UcanaccessDriver
JDBC URL:     jdbc:ucanaccess:////fileserver/share/sales.accdb
</code></pre>

<ul>
<li><b>Adobe ColdFusion and Lucee:</b> add a datasource of the type "Other" in the administrator.</li>
<li><b>BoxLang:</b> use the two values as <code>class</code> and <code>connectionString</code> in this.datasources in Application.bx.</li>
</ul>

<p>
The account that runs your server needs permission to read the network share. A service that runs as a local system account usually has none.
</p>

<p>
Another way is to copy the file to the web server on a schedule and query the copy.
</p>
