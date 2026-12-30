---
title: How do I avoid forgetting to declare local variables?
date: November 13, 2006
author: Dale Fraser
authorwebsite: http://dale.fraser.id.au/
categories:
- Components
permalink: entries/How-do-I-avoid-forgetting-to-declare-local-variables.html
entryid: 118
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I avoid forgetting to declare local variables?</h3>

<p>
Put <code>var</code> in front of the first use of every variable in a function, or write <code>local.</code> in front of its name. Both mean the same:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	function addTax(required numeric price) {
		var rate = 0.2;
		local.total = arguments.price * (1 + rate);
		for (var i = 1; i &lt;= 3; i++) {
			local.last = i;
		}
		return local.total;
	}
	writeOutput(addTax(100));
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	function addTax( required numeric price ) {
		var rate  = 0.2;
		var total = arguments.price * ( 1 + rate );
		for ( var i = 1; i &lt;= 3; i++ ) {
			var last = i;
		}
		return total;
	}
	writeOutput( addTax( 100 ) );
&lt;/bx:script&gt;
</code></pre>

<p>
Older code starts each function with <code>&lt;cfset var local = structNew()&gt;</code>. That was needed before ColdFusion 9. Now the <code>local</code> scope always exists, so you can remove the line.
</p>

<p>
In CFML, a variable without either ends up in the <code>variables</code> scope of the component. If the component is in the application or session scope, all requests share that variable. One visitor can then see the data of another, but only when the site is busy, which makes it very hard to find.
</p>

<p>
The usual places where people forget it:
</p>

<ul>
<li>the counter of a loop</li>
<li>the name of a query, such as <code>&lt;cfquery name="local.users"&gt;</code></li>
<li>the result of <code>&lt;cfhttp&gt;</code>, <code>&lt;cffile&gt;</code> and other tags with a <code>result</code> or <code>variable</code> attribute</li>
</ul>

<h4>Let a tool find them</h4>

<p>
<a href="https://github.com/cflint/CFLint">CFLint</a> is a free program that reads your code and lists variables without a scope. Many editors can show its results while you type.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Lucee:</b> can treat such variables as local for you. Set <code>this.localMode = "modern"</code> in Application.cfc. Code that relies on the old behavior may break, so test it.</li>
<li><b>BoxLang:</b> in .bx and .bxm files, a variable that you set inside a function is local by default. In .cfm and .cfc files it follows the CFML rule.</li>
</ul>
