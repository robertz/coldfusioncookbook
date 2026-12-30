---
title: How can an Application.cfc's extend to other Application.cfc's?
date: October 19, 2006
author: Sean Corfield
authorwebsite: http://corfield.org/
categories:
- Application Management
permalink: entries/How-can-an-Applicationcfcs-extend-to-other-Applicationcfcs.html
entryid: 116
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can an Application.cfc's extend to other Application.cfc's?</h3>

<p>
A folder below your application can have its own Application.cfc that takes over the settings and methods of the one above. You need a small file in between, because a component called Application cannot extend another one with the same name directly.
</p>

<p>
Next to the main Application.cfc, create ProxyApplication.cfc. In BoxLang the files end in .bx:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component extends="Application" {
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class extends="Application" {
}
</code></pre>

<p>
In the subfolder, extend that file. Here the main application is in a folder called shop under the web root:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component extends="shop.ProxyApplication" {
	this.name = "shopAdmin";

	function onRequestStart(targetPage) {
		super.onRequestStart(targetPage);
		request.area = "admin";
		return true;
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class extends="shop.ProxyApplication" {
	this.name = "shopAdmin";

	function onRequestStart( targetPage ) {
		super.onRequestStart( targetPage );
		request.area = "admin";
		return true;
	}
}
</code></pre>

<p>
If the main Application.cfc is in the web root itself, use <code>extends="ProxyApplication"</code>.
</p>

<p>
Methods that you leave out are taken from the main file. If you write your own, call the original with <code>super</code>, as here, unless you want to replace it.
</p>

<p>
The name decides which application and session scope you get. With a new <code>this.name</code>, the subfolder has scopes of its own, and people who logged in to the main application are not logged in here. Leave the name out to share everything.
</p>

<p>
Thanks to Sean Corfield, who wrote about this trick first.
</p>
