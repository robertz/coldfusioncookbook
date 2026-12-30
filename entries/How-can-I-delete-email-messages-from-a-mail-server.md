---
title: How can I delete email messages from a mail server?
date: July 17, 2008
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Email
permalink: entries/How-can-I-delete-email-messages-from-a-mail-server.html
entryid: 147
updated: December 30, 2026
tested: Lucee 6.2, against a local test mail server. Adobe ColdFusion was checked against documentation only, because its mail package was not installed
---

<h3>How can I delete email messages from a mail server?</h3>

<p>
In CFML, use <code>&lt;cfpop&gt;</code> with the delete action. First get the headers, which give you the unique ID of each message, then delete the ones you want to remove:
</p>

<pre><code class="language-markup">&lt;cfpop action="getHeaderOnly" name="messages"
	server="pop.example.com" secure="true" port="995"
	username="#mailUser#" password="#mailPassword#"&gt;

&lt;cfloop query="messages"&gt;
	&lt;cfif messages.subject contains "Delivery report"&gt;
		&lt;cfpop action="delete" uid="#messages.uid#"
			server="pop.example.com" secure="true" port="995"
			username="#mailUser#" password="#mailPassword#"&gt;
	&lt;/cfif&gt;
&lt;/cfloop&gt;
</code></pre>

<p>
Use the <code>uid</code> and not the <code>messageNumber</code>. The number of a message changes as soon as an earlier one is removed, so you could delete the wrong one.
</p>

<p>
Never leave out both. In our test, Lucee accepted that without an error and deleted what it found in the mailbox.
</p>

<p>
<code>&lt;cfimap&gt;</code> does the same for IMAP mailboxes, and can also move a message to another folder. That is safer than deleting it.
</p>

<p>
Many mail providers, such as Gmail and Microsoft 365, no longer accept a normal password from programs. You may need an app password, or the programming interface of the provider.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the mail package (<code>cfpm install mail</code>).</li>
<li><b>BoxLang:</b> has no component for reading mail. Its bx-mail module only sends. Use a Java mail library, or the web API of your mail provider.</li>
</ul>
