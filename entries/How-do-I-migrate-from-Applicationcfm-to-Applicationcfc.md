---
title: How do I migrate from Application.cfm to Application.cfc?
date: December 26, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Application Management
permalink: entries/How-do-I-migrate-from-Applicationcfm-to-Applicationcfc.html
entryid: 124
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I migrate from Application.cfm to Application.cfc?</h3>

<p>
Move the settings from the <code>&lt;cfapplication&gt;</code> tag to variables in the <code>this</code> scope, and move the code to the method that fits it:
</p>

<table>
<tr><th>In Application.cfm</th><th>In Application.cfc</th></tr>
<tr><td>Attributes of <code>&lt;cfapplication&gt;</code></td><td>Settings such as <code>this.name</code></td></tr>
<tr><td>Code that runs once and sets application variables</td><td><code>onApplicationStart()</code></td></tr>
<tr><td>Code that sets defaults for a session</td><td><code>onSessionStart()</code></td></tr>
<tr><td>Code that runs for every page</td><td><code>onRequestStart()</code></td></tr>
<tr><td><code>&lt;cferror&gt;</code></td><td><code>onError()</code></td></tr>
<tr><td>OnRequestEnd.cfm</td><td><code>onRequestEnd()</code></td></tr>
</table>

<p>
Say you have this Application.cfm:
</p>

<pre><code class="language-markup">&lt;cfapplication name="shop" sessionManagement="true"&gt;
&lt;cfif not structKeyExists(application, "taxRate")&gt;
	&lt;cfset application.taxRate = 0.2&gt;
&lt;/cfif&gt;
&lt;cfif not structKeyExists(session, "cart")&gt;
	&lt;cfset session.cart = []&gt;
&lt;/cfif&gt;
&lt;cfset request.startedAt = getTickCount()&gt;
</code></pre>

<p>
It becomes this Application.cfc, or Application.bx in BoxLang:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	this.name = "shop";
	this.sessionManagement = true;

	function onApplicationStart() {
		application.taxRate = 0.2;
		return true;
	}

	function onSessionStart() {
		session.cart = [];
	}

	function onRequestStart(targetPage) {
		request.startedAt = getTickCount();
		return true;
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	this.name = "shop";
	this.sessionManagement = true;

	function onApplicationStart() {
		application.taxRate = 0.2;
		return true;
	}

	function onSessionStart() {
		session.cart = [];
	}

	function onRequestStart( targetPage ) {
		request.startedAt = getTickCount();
		return true;
	}
}
</code></pre>

<p>
You no longer need to check whether a variable exists, because each method runs at the right moment.
</p>

<p>
One thing changes. In Application.cfm, a plain variable was also available in your page. In Application.cfc it is not, because the component has its own <code>variables</code> scope. Put such values in the <code>request</code> scope, or include the page from an <code>onRequest()</code> method.
</p>

<p>
If both files are in a folder, only Application.cfc is used. Test the new one, and then delete the old one.
</p>
