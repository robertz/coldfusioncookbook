---
title: How can I ensure there are no leading or trailing spaces in my variable? 
date: January 27, 2006
author: Charlie Griefer
authorwebsite: http://charlie.griefer.com/
categories:
- Display and Layout
permalink: entries/How-can-I-ensure-there-are-no-leading-or-trailing-spaces-in-my-variable-.html
entryid: 44
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I ensure there are no leading or trailing spaces in my variable? </h3>

<p>
Use <code>trim()</code>. It removes spaces, tabs and line breaks from both ends of a string:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset userName = "   Jacob Smith  "&gt;
&lt;cfset userName = trim(userName)&gt;
&lt;cfoutput&gt;[#userName#]&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	userName = "   Jacob Smith  ".trim();
	writeOutput( "[#userName#]" );
&lt;/bx:script&gt;
</code></pre>

<p>
Both print [Jacob Smith]. Spaces inside the text stay.
</p>

<p>
To clean only one end, use <code>lTrim()</code> for the start or <code>rTrim()</code> for the end.
</p>

<p>
Text that was copied from a web page or a word processor can contain non-breaking spaces, which look the same but are not removed by <code>trim()</code>. Turn them into normal spaces first:
</p>

<pre><code class="language-markup">&lt;cfset pasted = chr(160) &amp; "Jacob" &amp; chr(160)&gt;
&lt;cfoutput&gt;[#trim(replace(pasted, chr(160), " ", "all"))#]&lt;/cfoutput&gt;
</code></pre>

<p>
In BoxLang, write <code>char(160)</code> instead of <code>chr(160)</code>.
</p>
