---
title: How can I send mail with ColdFusion that will not generate auto-reponsder (vacation) messages?
date: July 7, 2008
author: Kamru Miah
authorwebsite: 
categories:
- Email
permalink: entries/How-can-I-send-mail-with-ColdFusion-that-will-not-generate-autoreponsder-vacation-messages.html
entryid: 143
updated: December 30, 2026
tested: Lucee 6.2, against a local test mail server. Adobe ColdFusion and BoxLang were checked against documentation only, because their mail add-ons were not installed
---

<h3>How can I send mail with ColdFusion that will not generate auto-reponsder (vacation) messages?</h3>

<p>
Add the header <code>Auto-Submitted</code>. It tells other mail systems that a program sent the message, so they should not answer it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfmail to="#customerEmail#" from="orders@example.com" subject="Your order has been sent"&gt;
	&lt;cfmailparam name="Auto-Submitted" value="auto-generated"&gt;
	&lt;cfmailparam name="X-Auto-Response-Suppress" value="All"&gt;
Your order is on its way.
&lt;/cfmail&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:mail to="#customerEmail#" from="orders@example.com" subject="Your order has been sent"&gt;
	&lt;bx:mailparam name="Auto-Submitted" value="auto-generated"&gt;
	&lt;bx:mailparam name="X-Auto-Response-Suppress" value="All"&gt;
Your order is on its way.
&lt;/bx:mail&gt;
</code></pre>

<p>
The second header is for Microsoft Exchange and Outlook, which have their own name for this.
</p>

<p>
An older header, <code>Precedence: bulk</code>, has much the same effect on some systems. It also says that the message is part of a mass mailing, so do not use it for something like a receipt.
</p>

<p>
No header works everywhere. Some systems will still reply, so send from an address where replies do no harm.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the mail package (<code>cfpm install mail</code>).</li>
<li><b>BoxLang:</b> needs the <a href="https://boxlang.ortusbooks.com/boxlang-framework/modularity/mail">bx-mail module</a>.</li>
</ul>
