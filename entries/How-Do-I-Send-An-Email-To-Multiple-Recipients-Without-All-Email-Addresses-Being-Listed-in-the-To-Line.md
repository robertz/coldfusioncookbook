---
title: How Do I Send An Email To Multiple Recipients Without All Email Addresses Being Listed in the To Line?
date: July 7, 2008
author: Todd Sharp
authorwebsite: http://cfsilence.com
categories:
- Email
permalink: entries/How-Do-I-Send-An-Email-To-Multiple-Recipients-Without-All-Email-Addresses-Being-Listed-in-the-To-Line.html
entryid: 122
updated: December 30, 2026
tested: Adobe ColdFusion 2023 and Lucee 6.2, against a local test mail server. BoxLang was checked against documentation only, because its mail module was not installed
---

<h3>How Do I Send An Email To Multiple Recipients Without All Email Addresses Being Listed in the To Line?</h3>

<p>
Send each person their own message. In CFML, give the mail tag a query, and it sends one message for every row:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfquery name="subscribers" datasource="myDatasource"&gt;
	SELECT emailAddress, firstName
	FROM subscribers
	WHERE wantsNews = 1
&lt;/cfquery&gt;

&lt;cfmail query="subscribers" to="#subscribers.emailAddress#" from="news@example.com" subject="Our news"&gt;
Hello #subscribers.firstName#,

Here is our news for this month.
&lt;/cfmail&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	subscribers = queryExecute( "
		SELECT emailAddress, firstName
		FROM subscribers
		WHERE wantsNews = 1
	", {}, { datasource: "myDatasource" } );

	for ( person in subscribers ) {
		bx:mail to=person.emailAddress from="news@example.com" subject="Our news" {
			writeOutput( "Hello #person.firstName#, here is our news for this month." );
		}
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The engine needs to know your mail server. Set it once in the administrator, under Mail. You can also name it in the tag with <code>server</code>, <code>port</code>, <code>username</code> and <code>password</code>, which override that setting. Keep the password out of your code.
</p>

<p>
This also lets you use each person's name in the text.
</p>

<p>
If everybody gets exactly the same message, you can put all the addresses in the <code>bcc</code> attribute instead, and your own address in <code>to</code>. Recipients then cannot see each other. Mail servers often limit the number of addresses in one message, so this only suits short lists.
</p>

<p>
For a long list, use a mailing service. It takes care of people who unsubscribe and addresses that no longer work. Many mail servers treat a sudden large batch from a web server as spam.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the mail package (<code>cfpm install mail</code>).</li>
<li><b>BoxLang:</b> needs the <a href="https://boxlang.ortusbooks.com/boxlang-framework/modularity/mail">bx-mail module</a>. Its mail component has no query attribute, so the sample uses a loop. BoxLang has no administrator page for mail, so name the server in the tag or in the settings of the module.</li>
</ul>
