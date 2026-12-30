---
title: How do I remove repeated values from a list?
date: December 12, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Lists
permalink: entries/How-do-I-remove-repeated-values-from-a-list.html
entryid: 121
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I remove repeated values from a list?</h3>

<p>
Use <code>listRemoveDuplicates()</code>. By default it treats upper and lower case as different. Pass true as the third argument to ignore case:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset fruit = "apples,oranges,apples,bananas,ORANGES"&gt;
&lt;cfoutput&gt;
#listRemoveDuplicates(fruit)#&lt;br&gt;
#listRemoveDuplicates(fruit, ",", true)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set fruit = "apples,oranges,apples,bananas,ORANGES"&gt;
&lt;bx:output&gt;
#fruit.listRemoveDuplicates()#&lt;br&gt;
#fruit.listRemoveDuplicates( ",", true )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">apples,oranges,bananas,ORANGES
apples,oranges,bananas
</code></pre>

<p>
Older code often uses the function <code>ListDeleteDuplicates()</code> from cflib.org, which the first version of this entry showed. It gives the same result as the first line. You can replace it with the built-in function.
</p>

<p>
The first copy of each value is kept, and the order does not change.
</p>
