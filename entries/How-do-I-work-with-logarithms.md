---
title: How do I work with logarithms?
date: January 23, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/How-do-I-work-with-logarithms.html
entryid: 38
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I work with logarithms?</h3>

<p>
<code>log()</code> returns the natural logarithm of a number, <code>exp()</code> is its inverse, and <code>log10()</code> returns the logarithm to base 10:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
#numberFormat(log(100), "0.0000")#&lt;br&gt;
#numberFormat(exp(log(100)), "0.0000")#&lt;br&gt;
#log10(100)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
#numberFormat( log( 100 ), "0.0000" )#&lt;br&gt;
#numberFormat( exp( log( 100 ) ), "0.0000" )#&lt;br&gt;
#log10( 100 )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print 4.6052, 100.0000 and 2.
</p>

<p>
Without <code>numberFormat()</code>, you see more digits: 4.60517018599 in Adobe ColdFusion, and a few more in Lucee and BoxLang.
</p>

<p>
For any other base, divide two natural logarithms. For example, the base 2 logarithm of 8 is <code>log(8) / log(2)</code>, which is 3.
</p>

<p>
The results are not always exact, so round them before you compare them with a whole number.
</p>
