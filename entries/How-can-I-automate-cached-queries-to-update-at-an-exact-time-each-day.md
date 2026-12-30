---
title: How can I automate cached queries to update at an exact time each day?
date: March 15, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-automate-cached-queries-to-update-at-an-exact-time-each-day.html
entryid: 73
updated: December 30, 2026
tested: the BoxLang scheduler ran on BoxLang 1.20. The scheduled task for Adobe ColdFusion and Lucee was checked against documentation only
---

<h3>How can I automate cached queries to update at an exact time each day?</h3>

<p>
Keep the result in the application scope and let a scheduled task replace it at the time you want. You then decide when it changes, and no visitor has to wait for the query.
</p>

<p>
Put the query in one file, refreshRecipes.cfm:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfquery name="newestRecipes" datasource="myDatasource"&gt;
	SELECT TOP 20 id, title
	FROM recipes
	ORDER BY dateAdded DESC
&lt;/cfquery&gt;
&lt;cfset application.newestRecipes = newestRecipes&gt;
</code></pre>

<p>
Create a task that calls that page every day at noon. You only have to run this once:
</p>

<pre><code class="language-markup">&lt;cfschedule action="update" task="Refresh recipes"
	operation="HTTPRequest" url="https://www.example.com/tasks/refreshRecipes.cfm"
	startDate="#dateFormat(now(), "mm/dd/yyyy")#" startTime="12:00"
	interval="daily"&gt;
</code></pre>

<p>
You can also create it in the administrator, under Scheduled Tasks.
</p>

<h4>BoxLang</h4>

<p>
In BoxLang, a scheduler is a class. This is Tasks.bx, in a folder called schedulers:
</p>

<pre><code class="language-markup">class {
	property scheduler;

	function configure() {
		scheduler
			.task( "Refresh recipes" )
			.call( () =&gt; {
				application.newestRecipes = queryExecute(
					"SELECT TOP 20 id, title FROM recipes ORDER BY dateAdded DESC",
					{},
					{ datasource: "myDatasource" }
				);
			} )
			.everyDayAt( "12:00" );
	}
}
</code></pre>

<p>
Name it in Application.bx, and it starts together with your application:
</p>

<pre><code class="language-markup">this.schedulers = [ "schedulers.Tasks" ];
</code></pre>

<p>
Fill the variable in <code>onApplicationStart()</code> as well. Otherwise it does not exist between a restart and the next noon.
</p>

<p>
The time is that of the server, which may not be your own time zone.
</p>

<p>
Protect the page of the task, so that not everybody can call it. Allow only the address of the server, or ask for a secret value.
</p>
