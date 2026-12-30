---
title: You need to format a number as a US currency for output.
date: January 9, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/You-need-to-format-a-number-as-a-US-currency-for-output.html
entryid: 17
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to format a number as a US currency for output.</h3>

<p>
In CFML, use <code>dollarFormat()</code>. In BoxLang, use <code>lsCurrencyFormat()</code> with the US locale:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
#dollarFormat(5735.5)#&lt;br&gt;
#dollarFormat(-537)#
&lt;/cfoutput&gt;
</code></pre>

<p>
This prints:
</p>

<pre><code class="language-markup">$5,735.50
($537.00)
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
#lsCurrencyFormat( 5735.5, "local", "en_US" )#&lt;br&gt;
#lsCurrencyFormat( -537, "local", "en_US" )#
&lt;/bx:output&gt;
</code></pre>

<p>
This prints:
</p>

<pre><code class="language-markup">$5,735.50
-$537.00
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>Negative amounts:</b> <code>dollarFormat()</code> puts them in brackets, as accountants do. BoxLang uses a minus sign.</li>
<li><b>BoxLang:</b> <code>dollarFormat()</code> is part of the bx-compat-cfml module and is missing without it.</li>
<li><b>lsCurrencyFormat() in CFML:</b> it works too, but for -537 Adobe ColdFusion prints -$537.00 and Lucee prints ($537.00).</li>
</ul>
