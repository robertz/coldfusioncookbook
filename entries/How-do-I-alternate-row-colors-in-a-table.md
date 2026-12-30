---
title: How do I alternate row colors in a table?
date: January 9, 2006
author: Cory Toth
authorwebsite: 
categories:
- Display and Layout
permalink: entries/How-do-I-alternate-row-colors-in-a-table.html
entryid: 20
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I alternate row colors in a table?</h3>

<p>
Let the style sheet do it. You do not need any code on the server:
</p>

<pre><code class="language-markup">&lt;style&gt;
	.striped tr:nth-child(even) td { background-color: #efefef; }
&lt;/style&gt;
</code></pre>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;table class="striped"&gt;
	&lt;cfoutput query="employees"&gt;
		&lt;tr&gt;
			&lt;td&gt;#encodeForHTML(employees.firstName)#&lt;/td&gt;
			&lt;td&gt;#encodeForHTML(employees.city)#&lt;/td&gt;
		&lt;/tr&gt;
	&lt;/cfoutput&gt;
&lt;/table&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;table class="striped"&gt;
	&lt;bx:output query="employees"&gt;
		&lt;tr&gt;
			&lt;td&gt;#encodeForHTML( employees.firstName )#&lt;/td&gt;
			&lt;td&gt;#encodeForHTML( employees.city )#&lt;/td&gt;
		&lt;/tr&gt;
	&lt;/bx:output&gt;
&lt;/table&gt;
</code></pre>

<p>
In an email, where style sheets often do not work, use the row number to pick a color:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput query="employees"&gt;
	&lt;tr style="background-color: #(employees.currentRow mod 2 ? "##ffffff" : "##efefef")#"&gt;
		&lt;td&gt;#encodeForHTML(employees.firstName)#&lt;/td&gt;
	&lt;/tr&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output query="employees"&gt;
	&lt;tr style="background-color: #( employees.currentRow mod 2 ? "##ffffff" : "##efefef" )#"&gt;
		&lt;td&gt;#encodeForHTML( employees.firstName )#&lt;/td&gt;
	&lt;/tr&gt;
&lt;/bx:output&gt;
</code></pre>

<p>
The first version of this entry picked a class with <code>iif()</code> and <code>de()</code>. That still works, but <code>? :</code> is easier to read.
</p>

<p>
The hash sign of the color is doubled, because a single one would start an expression.
</p>
