---
title: How can you test to see if two arrays are the same?
date: July 21, 2008
author: Larry C. Lyons
authorwebsite: http://www.lyonsmorris.com/lyons/
categories:
- Data Structures
permalink: entries/How-can-you-test-to-see-if-two-arrays-are-the-same.html
entryid: 152
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can you test to see if two arrays are the same?</h3>

<p>
An array is a Java list in all three engines, so you can use the Java <code>equals()</code> method. It is true when both arrays hold equal values in the same order:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset first = ["tom", "dick", "harry"]&gt;
&lt;cfset second = ["tom", "dick", "harry"]&gt;
&lt;cfset third = ["harry", "dick", "tom"]&gt;
&lt;cfoutput&gt;
First and second: #first.equals(second)#&lt;br&gt;
First and third: #first.equals(third)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	first  = [ "tom", "dick", "harry" ];
	second = [ "tom", "dick", "harry" ];
	third  = [ "harry", "dick", "tom" ];
&lt;/bx:script&gt;
&lt;bx:output&gt;
First and second: #first.equals( second )#&lt;br&gt;
First and third: #first.equals( third )#
&lt;/bx:output&gt;
</code></pre>

<p>
The first line is true and the second is false. Adobe ColdFusion prints YES and NO. If the order does not matter, sort both arrays with <code>arraySort()</code> before you compare them.
</p>

<p>
The comparison is case sensitive, so "Tom" and "tom" are different.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Numbers and strings:</b> an array holding the number 1 and an array holding the string "1" are equal in Lucee, but not in Adobe ColdFusion or BoxLang. If your data mixes the two, compare the items in a loop.</li>
</ul>
