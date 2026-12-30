---
title: How to I initialize a CFC at the same time as I create it?
date: April 17, 2006
author: Michael Dinowitz
authorwebsite: http://www.houseoffusion.com/
categories:
- Components
permalink: entries/How-to-I-initialize-a-CFC-at-the-same-time-as-I-create-it.html
entryid: 83
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How to I initialize a CFC at the same time as I create it?</h3>

<p>
Use <code>new</code> and pass the values. The engine creates the object and calls its <code>init()</code> method. This is UserService.cfc, or UserService.bx in BoxLang:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	function init(required string datasourceName) {
		variables.datasourceName = arguments.datasourceName;
		return this;
	}

	function getDatasourceName() {
		return variables.datasourceName;
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	function init( required string datasourceName ) {
		variables.datasourceName = arguments.datasourceName;
		return this;
	}

	function getDatasourceName() {
		return variables.datasourceName;
	}
}
</code></pre>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset users = new UserService("myDatasource")&gt;
&lt;cfoutput&gt;#users.getDatasourceName()#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	users = new UserService( "myDatasource" );
	writeOutput( users.getDatasourceName() );
&lt;/bx:script&gt;
</code></pre>

<p>
The <code>variables</code> scope belongs to the object, so every method can use the value later.
</p>

<p>
End <code>init()</code> with <code>return this</code>. The caller gets whatever <code>init()</code> returns, and <code>this</code> is the object itself.
</p>

<p>
If the component is in another folder, use its path with dots, such as <code>new models.UserService("myDatasource")</code>.
</p>

<p>
In older code you will see <code>createObject("component", "UserService").init("myDatasource")</code>. It gives the same result.
</p>

<p>
If your component is written with tags, <code>init()</code> looks like this. You create the object in the same way:
</p>

<pre><code class="language-markup">&lt;cfcomponent output="false"&gt;
	&lt;cffunction name="init" access="public" output="false"&gt;
		&lt;cfargument name="datasourceName" type="string" required="true"&gt;
		&lt;cfset variables.datasourceName = arguments.datasourceName&gt;
		&lt;cfreturn this&gt;
	&lt;/cffunction&gt;
&lt;/cfcomponent&gt;
</code></pre>

<p>
An object like this has no data of its own that changes, so you can create it once in <code>onApplicationStart()</code> and keep it in the application scope.
</p>
