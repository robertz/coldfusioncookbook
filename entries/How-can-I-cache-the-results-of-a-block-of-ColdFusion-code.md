---
title: How can I cache the results of a block of ColdFusion code?
date: February 8, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-cache-the-results-of-a-block-of-ColdFusion-code.html
entryid: 55
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I cache the results of a block of ColdFusion code?</h3>

<p>
Catch the output of the block in a variable, and keep that variable in the application scope together with the time you made it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif not structKeyExists(application, "menuHTML")
	or dateDiff("n", application.menuMadeAt, now()) gte 60&gt;
	&lt;cfsavecontent variable="menuHTML"&gt;
		&lt;ul&gt;
			&lt;cfloop from="1" to="3" index="i"&gt;
				&lt;cfoutput&gt;&lt;li&gt;Item #i#&lt;/li&gt;&lt;/cfoutput&gt;
			&lt;/cfloop&gt;
		&lt;/ul&gt;
	&lt;/cfsavecontent&gt;
	&lt;cfset application.menuMadeAt = now()&gt;
	&lt;cfset application.menuHTML = menuHTML&gt;
&lt;/cfif&gt;

&lt;cfoutput&gt;#application.menuHTML#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:if !application.keyExists( "menuHTML" )
	|| dateDiff( "n", application.menuMadeAt, now() ) gte 60&gt;
	&lt;bx:savecontent variable="menuHTML"&gt;
		&lt;ul&gt;
			&lt;bx:loop from="1" to="3" index="i"&gt;
				&lt;bx:output&gt;&lt;li&gt;Item #i#&lt;/li&gt;&lt;/bx:output&gt;
			&lt;/bx:loop&gt;
		&lt;/ul&gt;
	&lt;/bx:savecontent&gt;
	&lt;bx:set application.menuMadeAt = now()&gt;
	&lt;bx:set application.menuHTML = menuHTML&gt;
&lt;/bx:if&gt;

&lt;bx:output&gt;#application.menuHTML#&lt;/bx:output&gt;
</code></pre>

<p>
The savecontent tag on its own does not cache anything. It only puts the output in a variable instead of on the page. The application scope is what keeps it for the next visitor.
</p>

<p>
The block runs again after 60 minutes. To refresh it earlier, delete the variable:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset structDelete(application, "menuHTML")&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set application.delete( "menuHTML" )&gt;
</code></pre>

<p>
The cache tag does all of this in one step, as shown in <a href="/entries/How-can-I-cache-a-ColdFusion-page-on-the-ColdFusion-server.html">how to cache a page on the server</a>.
</p>

<p>
In BoxLang you can also use the built-in cache, which removes old values for you:
</p>

<pre><code class="language-markup">&lt;bx:script&gt;
	menuHTML = cache().getOrSet( "menuHTML", () =&gt; buildMenu(), createTimeSpan( 0, 1, 0, 0 ) );
&lt;/bx:script&gt;
</code></pre>
