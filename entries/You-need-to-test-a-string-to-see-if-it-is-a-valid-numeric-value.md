---
title: You need to test a string to see if it is a valid numeric value.
date: January 12, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/You-need-to-test-a-string-to-see-if-it-is-a-valid-numeric-value.html
entryid: 15
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to test a string to see if it is a valid numeric value.</h3>

<p>
<code>isNumeric()</code> tells you whether a whole string is a number. <code>val()</code> reads a number from the start of a string, and returns 0 if there is none:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
#isNumeric("12.5")# #isNumeric("foo")#&lt;br&gt;
#val("100foo")# #val("foo")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
#isNumeric( "12.5" )# #isNumeric( "foo" )#&lt;br&gt;
#val( "100foo" )# #val( "foo" )#
&lt;/bx:output&gt;
</code></pre>

<p>
The first line is true and false (Adobe ColdFusion prints YES and NO). The second is 100 and 0.
</p>

<p>
<code>isNumeric()</code> also accepts values you may not expect, such as "1e3", which is 1000. If you want a whole number, use <code>isValid("integer", value)</code>, which rejects 12.5.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Commas:</b> BoxLang accepts "1,000" as a number. Adobe ColdFusion and Lucee do not. In all three, <code>isValid("integer", "1,000")</code> is false.</li>
</ul>
