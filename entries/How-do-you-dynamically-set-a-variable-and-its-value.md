---
title: How do you dynamically set a variable and its value?
date: March 2, 2006
author: Martin Thorpe
authorwebsite: http://www.nonstoploop.co.uk
categories:
- Data Structures
permalink: entries/How-do-you-dynamically-set-a-variable-and-its-value.html
entryid: 67
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you dynamically set a variable and its value?</h3>

<p>
Every scope is a structure, so put the name of the variable in brackets:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset variableName = "city"&gt;
&lt;cfset variables[variableName] = "Paris"&gt;
&lt;cfoutput&gt;#city#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	variableName = "city";
	variables[ variableName ] = "Paris";
	writeOutput( city );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print Paris. The same works for other scopes, for example <code>session[variableName]</code>.
</p>

<p>
Often a structure of your own is better. With <code>settings[variableName] = value</code>, a name that comes from a database or a form cannot overwrite one of your other variables.
</p>

<p>
Older code uses <code>setVariable()</code>, or quotes around the name on the left of the equals sign. Both still work in CFML, but BoxLang templates do not have <code>setVariable()</code>. Avoid <code>evaluate()</code>, which runs whatever text it is given.
</p>
