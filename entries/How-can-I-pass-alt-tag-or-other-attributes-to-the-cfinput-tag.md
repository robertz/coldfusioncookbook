---
title: How can I pass alt tag (or other attributes) to the cfinput tag?
date: January 29, 2007
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Forms
permalink: entries/How-can-I-pass-alt-tag-or-other-attributes-to-the-cfinput-tag.html
entryid: 127
updated: December 30, 2026
tested: Adobe ColdFusion 2023. The plain HTML sample needs no engine feature
---

<h3>How can I pass alt tag (or other attributes) to the cfinput tag?</h3>

<p>
Use a normal HTML <code>&lt;input&gt;</code> tag. It accepts every attribute there is, and browsers now do the checks that <code>&lt;cfinput&gt;</code> was made for:
</p>

<pre><code class="language-markup">&lt;form action="save.cfm" method="post"&gt;
	&lt;label for="email"&gt;Email&lt;/label&gt;
	&lt;input type="email" id="email" name="email" required maxlength="100"
		placeholder="ann@example.com" title="Where we send your receipt"&gt;

	&lt;input type="image" src="/images/send.png" alt="Send the form"&gt;
&lt;/form&gt;
</code></pre>

<p>
The <code>alt</code> attribute only belongs on an input of the type image. For a hint on another field, use a label, a title or a placeholder.
</p>

<p>
To put a value in the field, encode it for an attribute:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset email = 'ann"@example.com'&gt;
&lt;cfoutput&gt;&lt;input type="email" name="email" value="#encodeForHTMLAttribute(email)#"&gt;&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set email = 'ann"@example.com'&gt;
&lt;bx:output&gt;&lt;input type="email" name="email" value="#encodeForHTML( email )#"&gt;&lt;/bx:output&gt;
</code></pre>

<p>
If you have old pages with <code>&lt;cfinput&gt;</code>, Adobe ColdFusion passes attributes that it does not know on to the HTML, so you can just add them:
</p>

<pre><code class="language-markup">&lt;cfform action="save.cfm" name="signup"&gt;
	&lt;cfinput type="text" name="email" title="Where we send your receipt" data-step="1"&gt;
&lt;/cfform&gt;
</code></pre>

<p>
Always check the values again on the server, because anyone can send a request without your form.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Lucee:</b> <code>&lt;cfform&gt;</code> and <code>&lt;cfinput&gt;</code> are not part of a standard Lucee 6.</li>
<li><b>BoxLang:</b> has no <code>&lt;bx:form&gt;</code> or <code>&lt;bx:input&gt;</code>. The sample uses <code>encodeForHTML()</code>, because <code>encodeForHTMLAttribute()</code> needs the bx-esapi module.</li>
</ul>
