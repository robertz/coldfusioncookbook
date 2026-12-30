---
title: How can I convert ColdFusion variables into JavaScript variables?
date: March 23, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- JavaScript
permalink: entries/How-can-I-convert-ColdFusion-variables-into-JavaScript-variables.html
entryid: 77
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I convert ColdFusion variables into JavaScript variables?</h3>

<p>
Turn the value into JSON and put it in a data attribute. JavaScript then reads it with <code>JSON.parse()</code>. This works for strings, numbers, arrays, structures and queries:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset person = { "name": "Ann O'Brien", "scores": [ 8, 9 ] }&gt;
&lt;cfoutput&gt;&lt;div id="profile" data-person="#encodeForHTMLAttribute(serializeJSON(person))#"&gt;&lt;/div&gt;&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set person = { "name": "Ann O'Brien", "scores": [ 8, 9 ] }&gt;
&lt;bx:output&gt;&lt;div id="profile" data-person="#encodeForHTML( jsonSerialize( person ) )#"&gt;&lt;/div&gt;&lt;/bx:output&gt;
</code></pre>

<p>
In the page:
</p>

<pre><code class="language-markup">&lt;script&gt;
	const person = JSON.parse(document.getElementById("profile").dataset.person);
	console.log(person.name, person.scores[0]);
&lt;/script&gt;
</code></pre>

<p>
Encoding the JSON makes this safe. Without it, a text that contains a script tag could run its own code on your page.
</p>

<p>
Put the names of the keys in quotation marks. Without them, Adobe ColdFusion and Lucee turn them into capitals, and JavaScript sees <code>person.NAME</code>.
</p>

<h4>Queries</h4>

<p>
Ask for the query as an array with one structure for each row:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset people = queryNew("name,city", "varchar,varchar", [["Ann", "Rome"], ["Ben", "Oslo"]])&gt;
&lt;cfoutput&gt;&lt;div id="people" data-people="#encodeForHTMLAttribute(serializeJSON(people, "struct"))#"&gt;&lt;/div&gt;&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set people = queryNew( "name,city", "varchar,varchar", [ [ "Ann", "Rome" ], [ "Ben", "Oslo" ] ] )&gt;
&lt;bx:output&gt;&lt;div id="people" data-people="#encodeForHTML( jsonSerialize( people ) )#"&gt;&lt;/div&gt;&lt;/bx:output&gt;
</code></pre>

<p>
JavaScript then finds the first name in <code>people[0].name</code>. Adobe ColdFusion writes the column names in capitals, so there it is <code>people[0].NAME</code>.
</p>

<h4>With toScript</h4>

<p>
<code>toScript()</code> writes the JavaScript for you, and exists in all three engines:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset city = "Rome"&gt;
&lt;script&gt;
	&lt;cfoutput&gt;const #toScript(city, "city")#&lt;/cfoutput&gt;
&lt;/script&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set city = "Rome"&gt;
&lt;script&gt;
	&lt;bx:output&gt;const #toScript( city, "city" )#&lt;/bx:output&gt;
&lt;/script&gt;
</code></pre>

<p>
The result is <code>const city = "Rome";</code>. <code>toScript()</code> does not write the <code>const</code> itself. Without it, you would make a global variable.
</p>

<p>
Do not use <code>toScript()</code> for queries. Adobe ColdFusion and Lucee then write code that needs an old library, wddx.js.
</p>

<p>
Only use it for values of your own, not for text that visitors typed.
</p>

<h4>Data that changes while the page is open</h4>

<p>
Let JavaScript ask for it with <code>fetch()</code>, from a page or component that returns JSON.
</p>
