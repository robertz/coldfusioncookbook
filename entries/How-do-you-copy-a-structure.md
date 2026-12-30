---
title: How do you copy a structure?
date: January 17, 2006
author: Charlie Griefer
authorwebsite: http://charlie.griefer.com/
categories:
- Data Structures
permalink: entries/How-do-you-copy-a-structure.html
entryid: 31
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you copy a structure?</h3>

<p>
Use <code>duplicate()</code>. It copies everything, including structures and arrays inside the structure:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset original = { name: "Ann", address: { city: "Paris" } }&gt;
&lt;cfset copied = duplicate(original)&gt;
&lt;cfset copied.address.city = "Rome"&gt;
&lt;cfoutput&gt;#original.address.city#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	original = { name : "Ann", address : { city : "Paris" } };
	copied   = duplicate( original );
	copied.address.city = "Rome";
	writeOutput( original.address.city );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print Paris, because the original did not change.
</p>

<p>
A plain assignment, such as <code>copied = original</code>, does not make a copy. Both names then point to the same structure, and a change to one shows up in the other.
</p>

<p>
<code>structCopy()</code> is halfway between the two. It copies the top level only, so the address in this example would still be shared.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Arrays:</b> assigning an array makes a copy in Adobe ColdFusion, but not in Lucee or BoxLang, where both names point to the same array. Use <code>duplicate()</code> when you need a copy.</li>
</ul>
