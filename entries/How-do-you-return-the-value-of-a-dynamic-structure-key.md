---
title: How do you return the value of a dynamic structure key?
date: January 25, 2006
author: Ben Forta
authorwebsite: http://www.forta.com
categories:
- Data Structures
permalink: entries/How-do-you-return-the-value-of-a-dynamic-structure-key.html
entryid: 41
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you return the value of a dynamic structure key?</h3>

<p>
Use bracket notation, with the variable that holds the key inside the brackets:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset person = { "name": "Ann", "home town": "Paris" }&gt;
&lt;cfset keyName = "name"&gt;
&lt;cfoutput&gt;
#person[keyName]#&lt;br&gt;
#person["home town"]#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	person  = { name : "Ann", "home town" : "Paris" };
	keyName = "name";
&lt;/bx:script&gt;
&lt;bx:output&gt;
#person[ keyName ]#&lt;br&gt;
#person[ "home town" ]#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print Ann and Paris. Brackets are also the only way to read a key with a space or another special character in it, as the second line shows.
</p>

<p>
If the key may be missing, check it with <code>structKeyExists(person, keyName)</code> first, or give a default: <code>person[keyName] ?: "unknown"</code>.
</p>
