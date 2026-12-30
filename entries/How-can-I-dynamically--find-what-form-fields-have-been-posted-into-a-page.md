---
title: How can I dynamically  find what form fields have been posted into a page?
date: April 17, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Forms
permalink: entries/How-can-I-dynamically--find-what-form-fields-have-been-posted-into-a-page.html
entryid: 82
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, with a posted test form
---

<h3>How can I dynamically  find what form fields have been posted into a page?</h3>

<p>
The form scope is a structure, so you can loop over it. Skip <code>fieldNames</code>, which the engine adds itself:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
	&lt;cfloop collection="#form#" item="fieldName"&gt;
		&lt;cfif fieldName neq "fieldNames"&gt;
			#encodeForHTML(fieldName)#: #encodeForHTML(form[fieldName])#&lt;br&gt;
		&lt;/cfif&gt;
	&lt;/cfloop&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	form.each( ( fieldName, fieldValue ) =&gt; {
		if ( fieldName != "fieldNames" ) {
			writeOutput( "#encodeForHTML( fieldName )#: #encodeForHTML( fieldValue )#&lt;br&gt;" );
		}
	} );
&lt;/bx:script&gt;
</code></pre>

<p>
<code>form.fieldNames</code> itself is a list of the names, but it only exists after a form was posted.
</p>

<p>
Two things to remember:
</p>

<ul>
<li>A checkbox or radio button that is not selected is not sent at all. Give it a default with <code>&lt;cfparam&gt;</code> or <code>&lt;bx:param&gt;</code>.</li>
<li>Several fields with the same name arrive as one value, with commas between them.</li>
</ul>

<p>
Anyone can send any field to your page. Never copy all the fields into a database without a list of the ones you allow.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> shows the field names in capitals.</li>
<li><b>All engines:</b> the fields may come in another order than in the form. Use <code>form.fieldNames</code> if the order matters.</li>
</ul>
