---
title: How do you force an application to use SSL?
date: January 27, 2006
author: Terrence Ryan
authorwebsite: http://www.numtopia.com/terry
categories:
- Security
permalink: entries/How-do-you-force-an-application-to-use-SSL.html
entryid: 45
updated: December 30, 2026
tested: the redirect ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, over plain HTTP
---

<h3>How do you force an application to use SSL?</h3>

<p>
The best place is the web server, because it then covers images and other files too. In nginx, for example:
</p>

<pre><code class="language-markup">server {
    listen 80;
    server_name www.example.com;
    return 301 https://www.example.com$request_uri;
}
</code></pre>

<p>
If you cannot change the web server, do it in <code>onRequestStart()</code> of your application, or at the top of a page:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif not cgi.server_port_secure&gt;
	&lt;cflocation url="https://#cgi.server_name##cgi.script_name#" statusCode="301" addToken="false"&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	if ( !cgi.server_port_secure ) {
		location( url = "https://#cgi.server_name##cgi.script_name#", addToken = false, statusCode = 301 );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The code 301 means that the page has moved for good, and browsers remember that. Use 302 while you are testing. The first version of this entry did, because it is the default.
</p>

<p>
This leaves out the query string. Add <code>?#cgi.query_string#</code> if you need it and it is not empty.
</p>

<p>
If a load balancer or proxy handles the encryption, your engine only sees plain HTTP. The code above would then redirect forever. Look at the header that the proxy adds instead, usually <code>cgi.http_x_forwarded_proto</code>.
</p>

<p>
Once everything works over HTTPS, tell browsers to use nothing else:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfheader name="Strict-Transport-Security" value="max-age=31536000"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:header name="Strict-Transport-Security" value="max-age=31536000"&gt;
</code></pre>

<p>
Start with a small number of seconds. Browsers remember this, and you cannot take it back quickly.
</p>

<p>
Also set the cookies to secure, so that they are never sent over plain HTTP: <code>this.sessionCookie = { secure: true, httpOnly: true, sameSite: "Lax" }</code>.
</p>
