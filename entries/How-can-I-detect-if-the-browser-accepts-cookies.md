---
title: How can I detect if the browser accepts cookies?
date: May 22, 2006
author: Massimo Foti
authorwebsite: http://www.massimocorner.com
categories:
- Application Management
permalink: entries/How-can-I-detect-if-the-browser-accepts-cookies.html
entryid: 91
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I detect if the browser accepts cookies?</h3>

<p>
Set a cookie, send the browser to the same page again, and see whether the cookie comes back:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif structKeyExists(cookie, "cookieTest")&gt;
	Your browser accepts cookies.
&lt;cfelseif structKeyExists(url, "cookieTest")&gt;
	Your browser does not accept cookies.
&lt;cfelse&gt;
	&lt;cfcookie name="cookieTest" value="1" httpOnly="true" sameSite="Lax"&gt;
	&lt;cflocation url="#cgi.script_name#?cookieTest=1" addToken="false"&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	if ( cookie.keyExists( "cookieTest" ) ) {
		writeOutput( "Your browser accepts cookies." );
	} else if ( url.keyExists( "cookieTest" ) ) {
		writeOutput( "Your browser does not accept cookies." );
	} else {
		bx:cookie name="cookieTest" value="1" httpOnly="true" sameSite="Lax";
		location( url = "#cgi.script_name#?cookieTest=1", addToken = false );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
You need the second request. The server only sees a cookie when the browser sends it back, never in the request that sets it.
</p>

<p>
The first version of this entry used <code>getPageContext().forward()</code> to avoid the redirect. That cannot work, because a forward stays on the server. The browser gets no chance to send the cookie back.
</p>

<p>
If you only want to show a message, one line of JavaScript is enough and saves the redirect:
</p>

<pre><code class="language-markup">&lt;p id="cookieHint" hidden&gt;Please allow cookies, otherwise you cannot log in.&lt;/p&gt;
&lt;script&gt;
	document.getElementById("cookieHint").hidden = navigator.cookieEnabled;
&lt;/script&gt;
</code></pre>

<p>
Do the check on the login page or in the shopping cart, not on every page. Search engines do not keep cookies, and would never get past the check.
</p>
