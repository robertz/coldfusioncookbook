---
title: How can I make a form submit to itself without hardcoding the file name?
date: January 9, 2006
author: Ben Forta
authorwebsite: http://www.forta.com
categories:
- Forms
permalink: entries/How-can-I-make-a-form-submit-to-itself-without-hardcoding-the-file-name.html
entryid: 22
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I make a form submit to itself without hardcoding the file name?</h3>

<p>
Leave out the action attribute. The browser then sends the form to the address of the page it is on:
</p>

<pre><code class="language-markup">&lt;form method="post"&gt;
	&lt;input type="text" name="city"&gt;
	&lt;button&gt;Save&lt;/button&gt;
&lt;/form&gt;
</code></pre>

<p>
This keeps the values in the query string as well. If you do not want those, use the path of the current page:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
&lt;form action="#encodeForHTML(cgi.script_name)#" method="post"&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
&lt;form action="#encodeForHTML( cgi.script_name )#" method="post"&gt;
&lt;/bx:output&gt;
</code></pre>

<p>
At the top of the page, check whether the form was posted:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif cgi.request_method eq "POST"&gt;
	&lt;!--- Save the data here ---&gt;
	&lt;cflocation url="#cgi.script_name#?saved=1" addToken="false"&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	if ( cgi.request_method == "POST" ) {
		// Save the data here
		location( url = "#cgi.script_name#?saved=1", addToken = false );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The redirect after saving is important. Without it, a visitor who reloads the page sends the form a second time.
</p>
