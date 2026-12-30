---
title: How do I get around a lack of constructors in CFCs?
date: June 12, 2006
author: Hal Helms
authorwebsite: http://halhelms.com/
categories:
- Components
permalink: entries/How-do-I-get-around-a-lack-of-constructors-in-CFCs.html
entryid: 98
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I get around a lack of constructors in CFCs?</h3>

<p>
There is no lack of them anymore. A method called <code>init()</code> is the constructor, and <code>new</code> calls it for you. This is Person.cfc, or Person.bx in BoxLang:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component accessors="true" {
	property name="firstName";
	property name="lastName";

	public Person function init(required string firstName, string lastName = "") {
		variables.firstName = arguments.firstName;
		variables.lastName = arguments.lastName;
		return this;
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	property firstName;
	property lastName;

	function init( required string firstName, string lastName = "" ) {
		variables.firstName = arguments.firstName;
		variables.lastName = arguments.lastName;
		return this;
	}
}
</code></pre>

<p>
Create an object with <code>new</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset ann = new Person("Ann", "Lee")&gt;
&lt;cfoutput&gt;#ann.getFirstName()# #ann.getLastName()#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	ann = new Person( "Ann", "Lee" );
	writeOutput( "#ann.getFirstName()# #ann.getLastName()#" );
&lt;/bx:script&gt;
</code></pre>

<p>
With <code>accessors</code> on, the engine writes a get and a set method for each property.
</p>

<p>
If you only want to store the values, leave out <code>init()</code> and pass them by name: <code>new Person(firstName = "Ann", lastName = "Lee")</code>.
</p>

<p>
Older code uses <code>createObject("component", "Person").init("Ann")</code>. It still works and does the same. Note that <code>createObject()</code> on its own does not call <code>init()</code>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>BoxLang:</b> accessors are on by default in a .bx class.</li>
</ul>
