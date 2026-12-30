---
title: How do I make sure a string is safe to use with JavaScript?
date: March 29, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- JavaScript
permalink: entries/How-do-I-make-sure-a-string-is-safe-to-use-with-JavaScript.html
entryid: 78
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I make sure a string is safe to use with JavaScript?</h3>

<p>
Inside a script, use <code>encodeForJavaScript()</code>. It replaces every character that could end the string or start something else:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset userName = "Ann ""The Cook"" O'Brien&lt;/script&gt;"&gt;
&lt;script&gt;
	&lt;cfoutput&gt;const userName = "#encodeForJavaScript(userName)#";&lt;/cfoutput&gt;
&lt;/script&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set userName = "Ann ""The Cook"" O'Brien&lt;/script&gt;"&gt;
&lt;script&gt;
	&lt;bx:output&gt;const userName = "#encodeForJavaScript( userName )#";&lt;/bx:output&gt;
&lt;/script&gt;
</code></pre>

<p>
In BoxLang this function comes with the bx-esapi module, which you have to install.
</p>

<p>
Always keep the quotation marks round the value. The function only makes text safe inside them.
</p>

<h4>A way without the module</h4>

<p>
Put the value in a data attribute and read it from there. You need no JavaScript encoding at all:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset userName = "Ann ""The Cook"" O'Brien"&gt;
&lt;cfoutput&gt;&lt;p id="greeting" data-name="#encodeForHTMLAttribute(userName)#"&gt;&lt;/p&gt;&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set userName = "Ann ""The Cook"" O'Brien"&gt;
&lt;bx:output&gt;&lt;p id="greeting" data-name="#encodeForHTML( userName )#"&gt;&lt;/p&gt;&lt;/bx:output&gt;
</code></pre>

<pre><code class="language-markup">&lt;script&gt;
	const greeting = document.getElementById("greeting");
	greeting.textContent = "Hello " + greeting.dataset.name;
&lt;/script&gt;
</code></pre>

<p>
Use <code>textContent</code> and not <code>innerHTML</code>, because the second one would run HTML that is in the value.
</p>

<p>
Older code uses <code>jsStringFormat()</code>. It takes care of quotation marks and line breaks, but not of a closing script tag, so a visitor could still break out of your script.
</p>

<p>
For arrays and structures, see <a href="/entries/How-can-I-convert-ColdFusion-variables-into-JavaScript-variables.html">how to convert variables</a>.
</p>
