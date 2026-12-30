---
title: How can I retrieve attachments from an email message?
date: July 17, 2008
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Email
permalink: entries/How-can-I-retrieve-attachments-from-an-email-message.html
entryid: 148
updated: December 30, 2026
tested: Lucee 6.2, against a local test mail server. Adobe ColdFusion was checked against documentation only, because its mail package was not installed
---

<h3>How can I retrieve attachments from an email message?</h3>

<p>
In CFML, use <code>&lt;cfpop&gt;</code> with the action <code>getAll</code> and tell it where to save the attachments:
</p>

<pre><code class="language-markup">&lt;cfpop action="getAll" name="messages"
	server="pop.example.com" secure="true" port="995"
	username="#mailUser#" password="#mailPassword#"
	attachmentPath="#attachmentFolder#" generateUniqueFilenames="true"&gt;

&lt;cfoutput query="messages"&gt;
	&lt;h3&gt;#encodeForHTML(messages.subject)#&lt;/h3&gt;
	&lt;cfloop list="#messages.attachments#" index="fileName" delimiters="#chr(9)#"&gt;
		#encodeForHTML(fileName)#&lt;br&gt;
	&lt;/cfloop&gt;
&lt;/cfoutput&gt;
</code></pre>

<p>
The query has two columns about attachments. <code>attachments</code> has the original names, and <code>attachmentFiles</code> has the full paths of the saved files. Both are lists with a tab between the items.
</p>

<p>
<code>generateUniqueFilenames</code> stops two files with the same name from replacing each other.
</p>

<p>
Save attachments outside the web root, and do not trust them. Anybody can send you a file. Check the type and scan it before you let people open it.
</p>

<p>
<code>&lt;cfimap&gt;</code> has the same attributes, for IMAP mailboxes.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the mail package (<code>cfpm install mail</code>).</li>
<li><b>BoxLang:</b> has no component for reading mail. Its bx-mail module only sends. Use a Java mail library, or the web API of your mail provider.</li>
</ul>
