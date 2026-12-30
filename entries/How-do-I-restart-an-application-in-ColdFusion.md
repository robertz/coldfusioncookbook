---
title: How do I restart an application in ColdFusion?
date: September 15, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Application Management
permalink: entries/How-do-I-restart-an-application-in-ColdFusion.html
entryid: 111
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I restart an application in ColdFusion?</h3>

<p>
Call <code>applicationStop()</code>. It ends the application, and the next request starts it again and runs <code>onApplicationStart()</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset applicationStop()&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set applicationStop()&gt;
</code></pre>

<p>
A common way to use it is a secret value in the address. This goes in <code>onRequestStart()</code>, and <code>application.reloadKey</code> comes from your settings:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">function onRequestStart(targetPage) {
	if (structKeyExists(url, "reload") and url.reload eq application.reloadKey) {
		applicationStop();
		location(url = cgi.script_name, addToken = false);
	}
	return true;
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">function onRequestStart( targetPage ) {
	if ( url.keyExists( "reload" ) &amp;&amp; url.reload == application.reloadKey ) {
		applicationStop();
		location( url = cgi.script_name, addToken = false );
	}
	return true;
}
</code></pre>

<h4>What happens to the sessions</h4>

<p>
In our test, people kept their session variables in Adobe ColdFusion and Lucee. In BoxLang 1.20 the sessions were gone after the restart, so people who were logged in have to log in again.
</p>

<p>
The variables that <code>onSessionStart()</code> sets are therefore not updated in CFML. If you changed that method, people get the new values with their next session.
</p>

<h4>Older ways and safety</h4>

<p>
Do not use a simple <code>?reload=true</code>. Anybody could then restart your application again and again.
</p>

<p>
Older code calls <code>onApplicationStart()</code> itself. That is not the same. It runs the method while other requests are using the application variables, and variables you no longer set stay behind. Another old way is to set the application timeout to zero for one request. You have to change the code twice for that, so <code>applicationStop()</code> is easier.
</p>

<p>
If you use a framework, look at its own way to do this first. In ColdBox it is <code>?fwreinit=1</code> with a password.
</p>
