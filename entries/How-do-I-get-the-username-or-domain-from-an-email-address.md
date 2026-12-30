---
title: How do I get the username or domain from an email address?
date: February 2, 2006
author: Tariq Ahmed
authorwebsite: http://www.cflex.net/
categories:
- Strings
- Lists
permalink: entries/How-do-I-get-the-username-or-domain-from-an-email-address.html
entryid: 49
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I get the username or domain from an email address?</h3>

<p>
Treat the address as a list that uses @ as its delimiter. The first item is the user name and the last item is the domain:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset emailAddress = "ray@example.com"&gt;
&lt;cfset userName = listFirst(emailAddress, "@")&gt;
&lt;cfset domainName = listLast(emailAddress, "@")&gt;
&lt;cfoutput&gt;#userName# at #domainName#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	emailAddress = "ray@example.com";
	userName     = emailAddress.listFirst( "@" );
	domainName   = emailAddress.listLast( "@" );
	writeOutput( "#userName# at #domainName#" );
&lt;/bx:script&gt;
</code></pre>

<p>
List functions use a comma as the delimiter unless you pass another one, which is why the second argument is needed here.
</p>

<p>
Check the address first with <code>isValid("email", emailAddress)</code>. If the text has no @ at all, both functions return the whole text.
</p>
