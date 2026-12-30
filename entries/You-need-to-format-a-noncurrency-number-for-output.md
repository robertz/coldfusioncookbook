---
title: You need to format a non-currency number for output.
date: January 9, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/You-need-to-format-a-noncurrency-number-for-output.html
entryid: 18
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to format a non-currency number for output.</h3>

<p>
Use <code>numberFormat()</code> with a mask that describes the result. <code>decimalFormat()</code> is a shortcut for thousands separators and two decimal places:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
#numberFormat(1234567.891)#&lt;br&gt;
#numberFormat(1234567.891, ",.00")#&lt;br&gt;
#numberFormat(0.5, "0.000")#&lt;br&gt;
#numberFormat(7, "000")#&lt;br&gt;
#decimalFormat(-1537)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
#numberFormat( 1234567.891 )#&lt;br&gt;
#numberFormat( 1234567.891, ",.00" )#&lt;br&gt;
#numberFormat( 0.5, "0.000" )#&lt;br&gt;
#numberFormat( 7, "000" )#&lt;br&gt;
#decimalFormat( -1537 )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">1,234,568
1,234,567.89
0.500
007
-1,537.00
</code></pre>

<p>
Without a mask, <code>numberFormat()</code> rounds to a whole number. In a mask, a comma adds thousands separators, a 0 is a digit that is always shown, and the digits after the point set how many decimal places you get.
</p>

<p>
An underscore in a mask is a digit that may be missing. A space takes its place, so numbers line up in plain text, such as in an email or a log. <code>numberFormat(12, "_____")</code> gives 12 with three spaces in front:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;&lt;pre&gt;#numberFormat(12, "_____")#
#numberFormat(5735, "_____")#&lt;/pre&gt;&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;&lt;pre&gt;#numberFormat( 12, "_____" )#
#numberFormat( 5735, "_____" )#&lt;/pre&gt;&lt;/bx:output&gt;
</code></pre>

<p>
To line up numbers in a table, do not pad them with spaces as older code does. Use CSS: <code>text-align: right</code> with <code>font-variant-numeric: tabular-nums</code>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Underscores with commas:</b> the mask <code>_,____.__</code> gives 5,735.00 in CFML and 5735.00 without the comma in BoxLang 1.20. Use <code>,.00</code> there.</li>
<li><b>Dollar signs in a mask:</b> older code has masks such as <code>-$_,____.__</code>. A negative number comes out as -$537.00 on BoxLang and $-537.00 on Lucee. For money, see <a href="/entries/You-need-to-format-a-number-as-a-US-currency-for-output.html">how to format US currency</a>.</li>
</ul>
