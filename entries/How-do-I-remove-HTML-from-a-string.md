---
title: How do I remove HTML from a string?
date: May 7, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Strings
permalink: entries/How-do-I-remove-HTML-from-a-string.html
entryid: 85
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I remove HTML from a string?</h3>

<p>
First decide what you need. To show text from a user safely, escape it when you print it. Removing the tags is a matter of appearance, for example to make a plain text summary, and does not make text safe.
</p>

<p>
To escape, use <code>encodeForHTML()</code>. The browser then shows the characters instead of treating them as HTML. To remove tags, use a regular expression:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset comment = "Hello &lt;b&gt;world&lt;/b&gt;!"&gt;
&lt;cfoutput&gt;
Escaped: #encodeForHTML(comment)#&lt;br&gt;
Removed: #encodeForHTML(reReplace(comment, "&lt;[^&gt;]*&gt;", "", "all"))#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set comment = "Hello &lt;b&gt;world&lt;/b&gt;!"&gt;
&lt;bx:output&gt;
Escaped: #encodeForHTML( comment )#&lt;br&gt;
Removed: #encodeForHTML( comment.reReplace( "&lt;[^&gt;]*&gt;", "", "all" ) )#
&lt;/bx:output&gt;
</code></pre>

<p>
The first version of this entry had a function called <code>stripHTML()</code> for this. It used the same expression, so the result is the same.
</p>

<p>
The regular expression is easy to fool with broken HTML, so the result is escaped as well.
</p>

<p>
If users are allowed some formatting, do not write your own filter. Use a library with a list of allowed tags, such as <a href="https://owasp.org/www-project-antisamy/">OWASP AntiSamy</a> or <a href="https://jsoup.org/">jsoup</a>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> <code>getSafeHTML()</code> cleans HTML with AntiSamy and is built in.</li>
<li><b>Lucee and BoxLang:</b> <code>getSafeHTML()</code> is not in a standard install.</li>
<li><b>Older code:</b> <code>htmlEditFormat()</code> escapes fewer characters. Use <code>encodeForHTML()</code> in new code. <code>htmlCodeFormat()</code> does the same as <code>htmlEditFormat()</code> and puts <code>&lt;pre&gt;</code> tags around the text. BoxLang does not have it in a standard install.</li>
</ul>
