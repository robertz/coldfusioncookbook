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
tested: Adobe ColdFusion 2023 and Lucee 6.2, against a local test mail server. BoxLang was checked against documentation only, because its mail module was not installed
---

<h3>How do I mail the contents of a form?</h3>

<p>
Put the fields you want into a text, one on each line, and mail that:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif cgi.request_method eq "POST"&gt;
	&lt;cfset body = ""&gt;
	&lt;cfloop list="name,email,message" index="fieldName"&gt;
		&lt;cfif structKeyExists(form, fieldName)&gt;
			&lt;cfset body &amp;= "#fieldName#: #form[fieldName]##chr(10)#"&gt;
		&lt;/cfif&gt;
	&lt;/cfloop&gt;
	&lt;cfmail to="info@example.com" from="website@example.com" subject="Contact form"&gt;#body#&lt;/cfmail&gt;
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
The list of names keeps out anything you did not ask for.
</p>

<h4>Every field</h4>

<p>
If the form changes often, loop over the whole form scope instead. Skip fieldNames, which the engine adds itself:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset body = ""&gt;
&lt;cfloop collection="#form#" item="fieldName"&gt;
	&lt;cfif fieldName neq "fieldNames"&gt;
		&lt;cfset body &amp;= "#fieldName#: #form[fieldName]##chr(10)#"&gt;
	&lt;/cfif&gt;
&lt;/cfloop&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	body = "";
	for ( fieldName in form ) {
		if ( fieldName != "fieldNames" ) {
			body &amp;= "#fieldName#: #form[ fieldName ]##char( 10 )#";
		}
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The fields do not always come in the order of the form, and buttons can be among them. See also <a href="/entries/How-can-I-dynamically--find-what-form-fields-have-been-posted-into-a-page.html">how to find what form fields were posted</a>.
</p>

<h4>Keep it safe</h4>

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
<li><b>Adobe ColdFusion:</b> needs the mail package (<code>cfpm install mail</code>). It can remove line breaks that a loop writes inside <code>&lt;cfmail&gt;</code>, and the fields then run together. That is why the sample builds the text first.</li>
<li><b>BoxLang:</b> needs the <a href="https://boxlang.ortusbooks.com/boxlang-framework/modularity/mail">bx-mail module</a>. <code>replyTo</code> is not in its list of attributes, so add a <code>Reply-To</code> header with <code>&lt;bx:mailparam&gt;</code>.</li>
</ul>
