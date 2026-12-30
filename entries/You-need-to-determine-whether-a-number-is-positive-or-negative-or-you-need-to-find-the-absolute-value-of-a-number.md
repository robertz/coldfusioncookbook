---
title: You need to determine whether a number is positive or negative, or you need to find the absolute value of a number.
date: January 9, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/You-need-to-determine-whether-a-number-is-positive-or-negative-or-you-need-to-find-the-absolute-value-of-a-number.html
entryid: 16
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to determine whether a number is positive or negative, or you need to find the absolute value of a number.</h3>

<p>
<code>sgn()</code> returns 1 for a positive number, 0 for zero and -1 for a negative number. <code>abs()</code> returns the number without its sign:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset balance = -127&gt;
&lt;cfoutput&gt;
Sign: #sgn(balance)#&lt;br&gt;
Absolute value: #abs(balance)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set balance = -127&gt;
&lt;bx:output&gt;
Sign: #sgn( balance )#&lt;br&gt;
Absolute value: #abs( balance )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print -1 and 127. If you only need to know whether a number is negative, a plain comparison such as <code>balance lt 0</code> is easier to read.
</p>
