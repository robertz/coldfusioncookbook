---
title: How do I perform trigonometric calculations?
date: January 24, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/How-do-I-perform-trigonometric-calculations.html
entryid: 37
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I perform trigonometric calculations?</h3>

<p>
All three engines have the same functions, and they work in radians, not degrees:
</p>

<table>
<tr><th>Function</th><th>Returns</th></tr>
<tr><td><code>pi()</code></td><td>Pi</td></tr>
<tr><td><code>sin(x)</code>, <code>cos(x)</code>, <code>tan(x)</code></td><td>The sine, cosine or tangent of an angle</td></tr>
<tr><td><code>asin(x)</code>, <code>acos(x)</code></td><td>The angle for a sine or cosine between -1 and 1</td></tr>
<tr><td><code>atn(x)</code></td><td>The angle for a tangent</td></tr>
</table>

<p>
To turn degrees into radians, multiply by pi/180. To go back, multiply by 180/pi:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset degrees = 30&gt;
&lt;cfset radians = degrees * pi() / 180&gt;
&lt;cfoutput&gt;
Sine of #degrees# degrees: #numberFormat(sin(radians), "0.0000")#&lt;br&gt;
Back to degrees: #numberFormat(asin(sin(radians)) * 180 / pi(), "0.00")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	degrees = 30;
	radians = degrees * pi() / 180;
	writeOutput( "Sine of #degrees# degrees: #numberFormat( sin( radians ), "0.0000" )#&lt;br&gt;" );
	writeOutput( "Back to degrees: #numberFormat( asin( sin( radians ) ) * 180 / pi(), "0.00" )#" );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print 0.5000 and 30.00.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Digits shown:</b> Adobe ColdFusion and Lucee print about 12 decimal places of a result and BoxLang prints more, so use <code>numberFormat()</code> when the output must match.</li>
</ul>
