---
title: How can I use ColdFusion to check a mail account?
date: June 12, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Miscellaneous
permalink: entries/How-can-I-use-ColdFusion-to-check-a-mail-account.html
entryid: 97
updated: December 30, 2026
tested: Lucee 6.2, against a local test mail server. Adobe ColdFusion was checked against documentation only, because its mail package was not installed
---

<h3>How can I use ColdFusion to check a mail account?</h3>

<p>
In CFML, use <code>&lt;cfpop&gt;</code> for a POP mailbox. The action <code>getHeaderOnly</code> is fast, because it does not download the messages themselves:
</p>

<pre><code class="language-markup">&lt;cfpop action="getHeaderOnly" name="messages"
	server="pop.example.com" secure="true" port="995"
	username="#mailUser#" password="#mailPassword#" timeout="20"&gt;

&lt;cfoutput&gt;You have #messages.recordCount# messages.&lt;/cfoutput&gt;
&lt;cfoutput query="messages"&gt;
	&lt;p&gt;#encodeForHTML(messages.from)#: #encodeForHTML(messages.subject)#&lt;/p&gt;
&lt;/cfoutput&gt;
</code></pre>

<p>
To read the messages as well, use the action <code>getAll</code>. The text is then in <code>messages.textBody</code> and the HTML version in <code>messages.htmlBody</code>. Use <code>maxRows</code> to get only a few at a time.
</p>

<p>
<code>&lt;cfimap&gt;</code> works in the same way for IMAP. That is the better choice if you also use the mailbox in a mail program, because it knows about folders and about which messages were read.
</p>

<p>
Never print the HTML of a message as it is. It can contain scripts. Show the text version, or clean the HTML first.
</p>

<p>
Many mail providers, such as Gmail and Microsoft 365, no longer accept a normal password from programs. You may need an app password, or the programming interface of the provider.
</p>

<p>
See also <a href="/entries/How-can-I-retrieve-attachments-from-an-email-message.html">how to save attachments</a> and <a href="/entries/How-can-I-delete-email-messages-from-a-mail-server.html">how to delete messages</a>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the mail package (<code>cfpm install mail</code>).</li>
<li><b>BoxLang:</b> has no component for reading mail. Its bx-mail module only sends. Use a Java mail library, or the web API of your mail provider.</li>
</ul>
