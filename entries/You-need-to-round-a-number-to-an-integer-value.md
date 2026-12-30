---
title: You need to round a number to an integer value.
date: January 10, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/You-need-to-round-a-number-to-an-integer-value.html
entryid: 24
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to round a number to an integer value.</h3>

<p>
There are four functions, and they differ in the direction they round:
</p>

<table>
<tr><th>Function</th><th>Rounds</th><th>99.5</th><th>-99.5</th></tr>
<tr><td><code>round()</code></td><td>To the nearest integer</td><td>100</td><td>-99 or -100, see below</td></tr>
<tr><td><code>fix()</code></td><td>Towards zero</td><td>99</td><td>-99</td></tr>
<tr><td><code>int()</code></td><td>Down</td><td>99</td><td>-100</td></tr>
<tr><td><code>ceiling()</code></td><td>Up</td><td>100</td><td>-99</td></tr>
</table>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset price = -99.5&gt;
&lt;cfoutput&gt;#round(price)# #fix(price)# #int(price)# #ceiling(price)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set price = -99.5&gt;
&lt;bx:output&gt;#round( price )# #fix( price )# #int( price )# #ceiling( price )#&lt;/bx:output&gt;
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>Negative halves:</b> <code>round(-99.5)</code> is -99 in Adobe ColdFusion and Lucee, which round halves up. BoxLang rounds halves away from zero and returns -100. The first version of this entry gave -100 for ColdFusion too, which is not what version 2023 returns. Positive numbers give the same result everywhere.</li>
<li><b>Decimal places:</b> Lucee and BoxLang accept a second argument, so <code>round(3.14159, 2)</code> is 3.14. Adobe ColdFusion does not. To show a fixed number of places on any engine, use <code>numberFormat(3.14159, "0.00")</code>.</li>
</ul>
