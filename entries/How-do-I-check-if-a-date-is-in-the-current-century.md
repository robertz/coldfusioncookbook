---
title: How do I check if a date is in the current century?
date: May 29, 2008
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Dates/Times
permalink: entries/How-do-I-check-if-a-date-is-in-the-current-century.html
entryid: 139
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I check if a date is in the current century?</h3>

<p>
No engine has a function that returns the century, but it is easy to work out from the year. Divide by 100 with the <code>\</code> operator, which drops the remainder. Two dates in the same century give the same number:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset theDate = createDate(2009, 1, 1)&gt;
&lt;cfif year(theDate) \ 100 eq year(now()) \ 100&gt;
	Same century.
&lt;cfelse&gt;
	A different century.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	theDate = createDate( 2009, 1, 1 );
	same    = year( theDate ) \ 100 == year( now() ) \ 100;
	writeOutput( same ? "Same century." : "A different century." );
&lt;/bx:script&gt;
</code></pre>

<p>
This treats 2000 to 2099 as one century, which is what most people mean. Strictly speaking, the 21st century began in 2001. If that matters, subtract 1 from each year before you divide.
</p>
