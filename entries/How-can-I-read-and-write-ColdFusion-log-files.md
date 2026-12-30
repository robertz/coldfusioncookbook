---
title: How can I read and write ColdFusion .log files?
date: February 2, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-can-I-read-and-write-ColdFusion-log-files.html
entryid: 51
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I read and write ColdFusion .log files?</h3>

<p>
Write to a log with <code>writeLog()</code>, or with the log tag. Name a file of your own, without the .log extension, to keep your messages apart from those of the server:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset writeLog(text = "User 42 joined the site", type = "information", file = "members")&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set writeLog( text = "User 42 joined the site", type = "information", file = "members" )&gt;
</code></pre>

<p>
The type can be information, warning, error or fatal.
</p>

<p>
In CFML, the log tag does the same:
</p>

<pre><code class="language-markup">&lt;cflog file="members" type="information" application="no" text="User 42 joined the site"&gt;
</code></pre>

<p>
<code>application="no"</code> leaves out the name of the application, which is otherwise part of each line. To write to the log that the server uses for applications, use <code>log="application"</code> instead of <code>file</code>.
</p>

<p>
Never write passwords, card numbers or session IDs to a log. If a message contains text from a visitor, remove line breaks from it first, so that nobody can fake a log entry:
</p>

<pre><code class="language-markup">&lt;cfset userName = "ann#chr(10)#fake entry"&gt;
&lt;cfset safeName = reReplace(userName, "[\r\n]", " ", "all")&gt;
&lt;cfoutput&gt;#encodeForHTML(safeName)#&lt;/cfoutput&gt;
</code></pre>

<h4>Where the logs are</h4>

<ul>
<li><b>Adobe ColdFusion:</b> in cfusion/logs, and in the administrator under Debugging &amp; Logging.</li>
<li><b>Lucee:</b> in the logs folder of the server or web context, and in the administrator.</li>
<li><b>BoxLang:</b> in the logs folder of the BoxLang home, which is .boxlang in your home folder unless you changed it.</li>
</ul>

<p>
Log files are plain text, so any program that shows text files can open them. To go through one in code, <a href="/entries/How-can-I-read-a-simple-text-file-processing-each-line-of-the-file.html">read it line by line</a>.
</p>
