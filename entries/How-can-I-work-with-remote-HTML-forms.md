---
title: How can I work with remote HTML forms?
date: February 1, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Forms
permalink: entries/How-can-I-work-with-remote-HTML-forms.html
entryid: 48
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I work with remote HTML forms?</h3>

<p>
Use the HTTP tag to send the fields that the form would send. Your server makes the request, so the visitor never leaves your site:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfhttp url="https://www.example.com/subscribe" method="post" result="answer" timeout="10"&gt;
	&lt;cfhttpparam type="formfield" name="email" value="#email#"&gt;
	&lt;cfhttpparam type="formfield" name="list" value="news"&gt;
&lt;/cfhttp&gt;

&lt;cfif val(answer.statusCode) eq 200&gt;
	&lt;cfoutput&gt;#encodeForHTML(answer.fileContent)#&lt;/cfoutput&gt;
&lt;cfelse&gt;
	The other site did not accept the form.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	bx:http url="https://www.example.com/subscribe" method="post" result="answer" timeout="10" {
		bx:httpparam type="formfield" name="email" value=email;
		bx:httpparam type="formfield" name="list" value="news";
	}

	if ( val( answer.statusCode ) == 200 ) {
		writeOutput( encodeForHTML( answer.fileContent ) );
	} else {
		writeOutput( "The other site did not accept the form." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
<code>answer.statusCode</code> is a text such as 200 OK, and <code>val()</code> takes the number from it.
</p>

<p>
To find the names of the fields, look at the source of the page with the form, or watch the request in the network tab of your browser. Include the hidden fields.
</p>

<p>
This has limits:
</p>

<ul>
<li>Many forms have a hidden token that changes on every visit and belongs to a cookie. You would have to load the page first, and send both back.</li>
<li>If the owner of the site changes the form, your code breaks. If they offer an API, use that instead.</li>
<li>Some sites do not allow it. Check their terms.</li>
</ul>

<p>
Never pass card numbers through your own server like this. Payment companies have hosted pages and APIs that keep the numbers away from you, and the rules for handling card data are strict.
</p>

<p>
Always set a timeout. Otherwise your page hangs whenever the other site does.
</p>
