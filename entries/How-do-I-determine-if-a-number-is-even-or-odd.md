---
title: How do I determine if a number is even or odd?
date: February 3, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Numbers
permalink: entries/How-do-I-determine-if-a-number-is-even-or-odd.html
entryid: 53
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I determine if a number is even or odd?</h3>

<p>
An even number leaves no remainder when it is divided by 2. The <code>mod</code> operator gives you that remainder:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset number = 5&gt;
&lt;cfif number mod 2 eq 0&gt;
	The number is even.
&lt;cfelse&gt;
	The number is odd.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	number = 5;
	writeOutput( number % 2 == 0 ? "The number is even." : "The number is odd." );
&lt;/bx:script&gt;
</code></pre>

<p>
Compare the remainder with 0, not with 1. For a negative odd number the remainder is -1, so a test for 1 would miss it.
</p>

<p>
<code>%</code> and <code>mod</code> do the same thing in all three engines. In CFML tags, <code>mod</code> is the more common spelling.
</p>
