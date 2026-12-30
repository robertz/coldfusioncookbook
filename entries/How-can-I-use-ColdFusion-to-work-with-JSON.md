---
title: How can I use ColdFusion to work with JSON?
date: July 1, 2008
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Strings
- JavaScript
permalink: entries/How-can-I-use-ColdFusion-to-work-with-JSON.html
entryid: 140
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I use ColdFusion to work with JSON?</h3>

<p>
JSON (JavaScript Object Notation) is a text format for passing data between systems, such as a server and the JavaScript in a browser. Each engine has functions to turn data into JSON, turn JSON back into data, and check whether a string is valid JSON.
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset person = {
	&quot;name&quot;: &quot;Ray&quot;,
	&quot;age&quot;: 35,
	&quot;languages&quot;: [&quot;CFML&quot;, &quot;JavaScript&quot;]
}&gt;
&lt;cfset json = serializeJSON(person)&gt;

&lt;cfif isJSON(json)&gt;
	&lt;cfset original = deserializeJSON(json)&gt;
	&lt;cfoutput&gt;#original.name# knows #arrayLen(original.languages)# languages.&lt;/cfoutput&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	person = {
		name      : &quot;Ray&quot;,
		age       : 35,
		languages : [ &quot;BoxLang&quot;, &quot;JavaScript&quot; ]
	};
	json = jsonSerialize( person );

	if ( isJSON( json ) ) {
		original = jsonDeserialize( json );
		writeOutput( &quot;#original.name# knows #original.languages.len()# languages.&quot; );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
In both cases the JSON holds the same data, although the order of the keys can differ between engines:
</p>

<pre><code class="language-markup">{&quot;name&quot;:&quot;Ray&quot;,&quot;age&quot;:35,&quot;languages&quot;:[&quot;CFML&quot;,&quot;JavaScript&quot;]}
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>Key case:</b> in CFML, quote the keys of a struct. An unquoted key, or one set with dot notation such as <code>person.name</code>, comes out in upper case: <code>{"NAME":"Ray"}</code>. JavaScript is case sensitive, so this is a common cause of missing values. BoxLang templates keep the case you typed.</li>
<li><b>Queries:</b> in CFML, <code>serializeJSON(query)</code> returns one object with COLUMNS and DATA. Use <code>serializeJSON(query, "struct")</code> for an array with one object per row. With that option, Adobe ColdFusion writes the column names in upper case and Lucee keeps their case. BoxLang's <code>jsonSerialize()</code> returns an array of objects by default.</li>
<li><b>Function names:</b> BoxLang calls these functions <code>jsonSerialize()</code> and <code>jsonDeserialize()</code>. The CFML names also work in <code>.cfm</code> files that run on BoxLang.</li>
<li><b>Null values:</b> after reading <code>{"nick":null}</code>, <code>structKeyExists()</code> says the <code>nick</code> key is missing in Adobe ColdFusion and Lucee with their default settings. In BoxLang the key exists and its value is null.</li>
</ul>
