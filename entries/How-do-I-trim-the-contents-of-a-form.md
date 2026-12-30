---
title: How do I trim the contents of a form?
date: January 13, 2006
author: Tjarko Rikkerink
authorwebsite: http://www.mximize.com
categories:
- Forms
permalink: entries/How-do-I-trim-the-contents-of-a-form.html
entryid: 28
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I trim the contents of a form?</h3>

<p>
Loop over the form scope and trim each value. Do this at the top of the page that receives the form, or in <code>onRequestStart()</code> of your application component:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfloop collection="#form#" item="fieldName"&gt;
	&lt;cfif isSimpleValue(form[fieldName])&gt;
		&lt;cfset form[fieldName] = trim(form[fieldName])&gt;
	&lt;/cfif&gt;
&lt;/cfloop&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	for ( fieldName in form ) {
		if ( isSimpleValue( form[ fieldName ] ) ) {
			form[ fieldName ] = trim( form[ fieldName ] );
		}
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Leave passwords alone. A space at the start or end may be part of one.
</p>

<p>
An earlier version of this entry also escaped the HTML here. Do not do that. Store what people typed, and use <code>encodeForHTML()</code> at the moment you print it. Otherwise names such as O'Brien end up in your database full of codes, and get escaped twice.
</p>
