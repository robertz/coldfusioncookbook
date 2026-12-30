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
tested: the scheduled task ran on Lucee 6.2, and the BoxLang scheduler on BoxLang 1.20. Adobe ColdFusion 2023 created and started the task, but its security rules blocked the local address of the test. The cachedWithin test used a Derby database on Adobe ColdFusion, and a query of queries on Lucee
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

<h4>Why not cachedWithin</h4>

<p>
The first version of this entry kept the query with <code>cachedWithin</code>. The scheduled page then ran the same query with a negative time span, <code>createTimeSpan(0, 0, 0, -1)</code>, to refresh it. In our test this worked in Lucee. In Adobe ColdFusion 2023 the query ran again, but other pages still got the old result. A time span of zero, <code>createTimeSpan(0, 0, 0, 0)</code>, works in both.
</p>

<p>
This way also only works if the name and the SQL are exactly the same in both places. A variable in the application scope has neither problem.
</p>

<p>
The time is that of the server, which may not be your own time zone.
</p>

<p>
Protect the page of the task, so that not everybody can call it. Allow only the address of the server, or ask for a secret value.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> <code>&lt;cfschedule&gt;</code> needs the scheduler package (<code>cfpm install scheduler</code>). An updated ColdFusion 2023 can refuse to call an address on your own network. The reason is then in scheduler.log. Add the address to <code>this.security.outboundNetwork.allowList</code> in Application.cfc, or to security-settings.json.</li>
</ul>
