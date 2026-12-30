---
title: How do I mail the contents of a form?
date: July 7, 2008
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Forms
- Email
permalink: entries/How-do-I-mail-the-contents-of-a-form.html
entryid: 1
updated: December 30, 2026
tested: Lucee 6.2, against a local test mail server. Adobe ColdFusion and BoxLang were checked against documentation only, because their mail add-ons were not installed
---

<h3>How do I mail the contents of a form?</h3>

<p>
Loop over the form scope inside the mail tag:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif cgi.request_method eq "POST"&gt;
	&lt;cfmail to="info@example.com" from="website@example.com" subject="Contact form"&gt;
&lt;cfloop list="name,email,message" index="fieldName"&gt;&lt;cfif structKeyExists(form, fieldName)&gt;
#fieldName#: #form[fieldName]#
&lt;/cfif&gt;&lt;/cfloop&gt;
	&lt;/cfmail&gt;
	Thank you for your message.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	if ( cgi.request_method == "POST" ) {
		bx:mail to="info@example.com" from="website@example.com" subject="Contact form" {
			for ( fieldName in [ "name", "email", "message" ] ) {
				if ( form.keyExists( fieldName ) ) {
					writeOutput( "#fieldName#: #form[ fieldName ]##char( 10 )#" );
				}
			}
		}
		writeOutput( "Thank you for your message." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The list of names keeps out anything you did not ask for. To send every field, loop over the whole form scope, as in <a href="/entries/How-can-I-dynamically--find-what-form-fields-have-been-posted-into-a-page.html">how to find what form fields were posted</a>.
</p>

<p>
Three rules for a contact form:
</p>

<ul>
<li>Never let the form decide who gets the message. Otherwise others can send spam through your server.</li>
<li>Send from your own address, and put the address of the visitor in the <code>replyTo</code> attribute. Mail that claims to come from someone else's address is often refused. Check it with <code>isValid("email", form.email)</code> first.</li>
<li>Send plain text, as here. If you send HTML, use <code>encodeForHTML()</code> on every value.</li>
</ul>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the mail package (<code>cfpm install mail</code>).</li>
<li><b>BoxLang:</b> needs the <a href="https://boxlang.ortusbooks.com/boxlang-framework/modularity/mail">bx-mail module</a>. <code>replyTo</code> is not in its list of attributes, so add a <code>Reply-To</code> header with <code>&lt;bx:mailparam&gt;</code>.</li>
</ul>
