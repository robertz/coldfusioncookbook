---
title: How do I know when a user's session ends?
date: January 16, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Application Management
permalink: entries/How-do-I-know-when-a-users-session-ends.html
entryid: 30
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I know when a user's session ends?</h3>

<p>
Add an <code>onSessionEnd()</code> method to Application.cfc, or Application.bx in BoxLang. The engine calls it when a session times out:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	this.name = "myApplication";
	this.sessionManagement = true;
	this.sessionTimeout = createTimeSpan(0, 0, 20, 0);

	function onSessionEnd(sessionScope, applicationScope) {
		if (structKeyExists(sessionScope, "userID")) {
			writeLog(text = "Session of user #sessionScope.userID# ended", file = "sessions");
		}
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	this.name = "myApplication";
	this.sessionManagement = true;
	this.sessionTimeout = createTimeSpan( 0, 0, 20, 0 );

	function onSessionEnd( sessionScope, applicationScope ) {
		writeLog( text = "A session ended", file = "sessions" );
	}
}
</code></pre>

<p>
The check for <code>userID</code> skips visitors who never logged in. Put your own variable there, or leave the check out to write a line for every session, as the first version of this entry did.
</p>

<p>
There is no request and no visitor at that moment. You cannot use the session and application scopes directly, only the two arguments, and nothing you print is shown to anybody.
</p>

<p>
The engine looks for old sessions from time to time, so the method can run some time after the timeout. It does not run when somebody closes the browser. Closing it ends nothing on the server, as <a href="/entries/How-do-I-end-a-session-when-the-user-closes-their-browser.html">another entry</a> explains.
</p>

<p>
Do not rely on this method for anything that must happen. If the server stops, the sessions may be gone without a call. Save important data, such as a shopping cart, when it changes.
</p>

<p>
To try it out, set the timeout to a few seconds, open a page once and wait a minute or two.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>BoxLang:</b> in our test with 1.20 the first argument was already empty, so the method could not tell whose session it was. If you need that, save it in a database during the session.</li>
</ul>
