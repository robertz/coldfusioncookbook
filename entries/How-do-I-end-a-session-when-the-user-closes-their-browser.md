---
title: How do I end a session when the user closes their browser?
date: September 22, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Application Management
permalink: entries/How-do-I-end-a-session-when-the-user-closes-their-browser.html
entryid: 112
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. The closing of a browser was imitated by dropping the cookies without an expiry date
---

<h3>How do I end a session when the user closes their browser?</h3>

<p>
You cannot do it directly, because the server does not notice when a browser is closed. You can make sure that somebody who opens the browser again gets a new session.
</p>

<p>
A cookie without an expiry date disappears when the browser closes. Set one next to the session, and end the session if it is missing. This goes in Application.cfc, or Application.bx in BoxLang:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	this.name = "myApplication";
	this.sessionManagement = true;
	this.sessionTimeout = createTimeSpan(0, 0, 20, 0);

	function onRequestStart(targetPage) {
		if (structKeyExists(session, "userID") and not structKeyExists(cookie, "browserOpen")) {
			sessionInvalidate();
			location(url = "/login.cfm", addToken = false);
		}
		return true;
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	this.name = "myApplication";
	this.sessionManagement = true;
	this.sessionTimeout = createTimeSpan( 0, 0, 20, 0 );

	function onRequestStart( targetPage ) {
		if ( session.keyExists( "userID" ) &amp;&amp; !cookie.keyExists( "browserOpen" ) ) {
			sessionInvalidate();
			location( url = "/login.bxm", addToken = false );
		}
		return true;
	}
}
</code></pre>

<p>
Set the cookie when somebody logs in, together with <code>session.userID</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfcookie name="browserOpen" value="1" httpOnly="true" sameSite="Lax"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:cookie name="browserOpen" value="1" httpOnly="true" sameSite="Lax"&gt;
</code></pre>

<p>
Good to know:
</p>

<ul>
<li>Browsers that reopen the last tabs also bring back these cookies. Some people never really close their browser.</li>
<li>Closing one tab is not the same as closing the browser.</li>
<li>The old session stays in the memory of the server until it times out. Keep the timeout short if that matters.</li>
</ul>

<p>
Always give people a log out link too, and call <code>sessionInvalidate()</code> there. On a shared computer that is the only safe way.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> can do this with a setting. <code>this.sessionCookie = { timeout: -1 }</code> makes the session cookies themselves disappear with the browser.</li>
<li><b>Lucee:</b> <code>this.sessionType = "jee"</code> has the same effect, because the JSESSIONID cookie has no expiry date.</li>
<li><b>BoxLang:</b> 1.20 always gives its session cookie an expiry date, so use the code above.</li>
</ul>
