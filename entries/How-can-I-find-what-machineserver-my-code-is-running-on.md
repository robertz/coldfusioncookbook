---
title: How can I find what machine/server my code is running on?
date: July 3, 2008
author: J.C. Overgaard
authorwebsite: http://yougiveloveabad.name
categories:
- Miscellaneous
permalink: entries/How-can-I-find-what-machineserver-my-code-is-running-on.html
entryid: 141
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I find what machine/server my code is running on?</h3>

<p>
Ask Java for the name of the machine. This works the same on all engines and operating systems:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset serverName = createObject("java", "java.net.InetAddress").getLocalHost().getHostName()&gt;
&lt;cfoutput&gt;#encodeForHTML(serverName)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	serverName = createObject( "java", "java.net.InetAddress" ).getLocalHost().getHostName();
	writeOutput( encodeForHTML( serverName ) );
&lt;/bx:script&gt;
</code></pre>

<p>
The name does not change while the server runs, so read it once in <code>onApplicationStart()</code> and keep it in the application scope.
</p>

<p>
If you run several instances of Adobe ColdFusion on one machine, this gives the name of the instance, such as cfusion:
</p>

<pre><code class="language-markup">&lt;cfoutput&gt;#getFileFromPath(server.coldfusion.rootDir)#&lt;/cfoutput&gt;
</code></pre>

<p>
Older code used the Java class <code>jrunx.kernel.JRun</code> for that. ColdFusion has not contained it since version 10, so the code gives an error.
</p>

<p>
In a container the name is only a random ID.
</p>

<h4>Development or live</h4>

<p>
Do not use the name of the machine to decide whether to send real mail or charge real cards. Names change, and a mistake is expensive. Set an environment variable on each server, and read it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset environmentName = "development"&gt;
&lt;cfif structKeyExists(server.system.environment, "APP_ENVIRONMENT")&gt;
	&lt;cfset environmentName = server.system.environment.APP_ENVIRONMENT&gt;
&lt;/cfif&gt;
&lt;cfoutput&gt;#encodeForHTML(environmentName)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	environmentName = server.system.environment.APP_ENVIRONMENT ?: "development";
	writeOutput( encodeForHTML( environmentName ) );
&lt;/bx:script&gt;
</code></pre>

<h4>Which engine it is</h4>

<p>
Each engine has its own structure in the server scope:
</p>

<ul>
<li><b>Adobe ColdFusion:</b> <code>server.coldfusion.productVersion</code></li>
<li><b>Lucee:</b> <code>server.lucee.version</code></li>
<li><b>BoxLang:</b> <code>server.boxlang.version</code></li>
</ul>

<p>
Lucee has <code>server.coldfusion</code> as well, so look for <code>server.lucee</code> first if your code has to tell them apart.
</p>

<p>
Do not show any of this to visitors. It helps attackers.
</p>
