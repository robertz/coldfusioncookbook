---
title: How do I get the directory for the current template?
date: January 26, 2006
author: Stan Winchester
authorwebsite: http://www.aftershockweb.com/
categories:
- File and Directory Access
permalink: entries/How-do-I-get-the-directory-for-the-current-template.html
entryid: 42
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I get the directory for the current template?</h3>

<p>
<code>getCurrentTemplatePath()</code> returns the full path of the file that is running, and <code>getDirectoryFromPath()</code> takes the file name off:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset currentDirectory = getDirectoryFromPath(getCurrentTemplatePath())&gt;
&lt;cfoutput&gt;#currentDirectory#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set currentDirectory = getDirectoryFromPath( getCurrentTemplatePath() )&gt;
&lt;bx:output&gt;#currentDirectory#&lt;/bx:output&gt;
</code></pre>

<p>
The result ends with a slash, so you can add a file name to it directly.
</p>

<p>
In an included file, this gives the directory of the included file. For the page that the visitor asked for, use <code>getBaseTemplatePath()</code> instead.
</p>

<p>
If you want the directory of your application, <code>expandPath("/")</code> returns the web root.
</p>
