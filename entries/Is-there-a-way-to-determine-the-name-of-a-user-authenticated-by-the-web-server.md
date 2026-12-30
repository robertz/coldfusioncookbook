---
title: Is there a way to determine the name of a user authenticated by the web server?
date: January 9, 2006
author: Ben Forta
authorwebsite: http://www.forta.com
categories:
- Security
permalink: entries/Is-there-a-way-to-determine-the-name-of-a-user-authenticated-by-the-web-server.html
entryid: 21
updated: December 30, 2026
tested: the samples ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, but without a login in the web server, so the name was empty
---

<h3>Is there a way to determine the name of a user authenticated by the web server?</h3>

<p>
Yes. If the web server asks for the login, it passes the name on, and you find it in <code>cgi.remote_user</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif len(cgi.remote_user)&gt;
	&lt;cfoutput&gt;Hello #encodeForHTML(cgi.remote_user)#&lt;/cfoutput&gt;
&lt;cfelse&gt;
	You are not logged in.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	if ( cgi.remote_user.len() ) {
		writeOutput( "Hello #encodeForHTML( cgi.remote_user )#" );
	} else {
		writeOutput( "You are not logged in." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Some web servers fill <code>cgi.auth_user</code> instead, so look there if the first one is empty.
</p>

<p>
With Windows authentication in IIS, the name includes the domain, as in OFFICE\ann. Take the last part to get the user:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;#listLast("OFFICE\ann", "\")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;#listLast( "OFFICE\ann", "\" )#&lt;/bx:output&gt;
</code></pre>

<p>
If the name is always empty:
</p>

<ul>
<li>Check that anonymous access is switched off for the folder. As long as it is allowed, the web server does not ask who you are.</li>
<li>Check that the connector or proxy between the web server and your engine passes the name on. If it uses a header, only accept that header from your own proxy, because a visitor can send one too.</li>
</ul>

<p>
Older code uses <code>getAuthUser()</code>. It returns the name from <code>&lt;cfloginuser&gt;</code>, or the one from the web server if there is none.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>BoxLang:</b> does not have <code>getAuthUser()</code> in a standard install.</li>
</ul>
