---
title: How can I use session variables to determine the date of a user's last visit?
date: June 30, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Application Management
permalink: entries/How-can-I-use-session-variables-to-determine-the-date-of-a-users-last-visit.html
entryid: 96
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I use session variables to determine the date of a user's last visit?</h3>

<p>
Session variables are gone soon after the visitor leaves, so they cannot remember a visit from last week. Keep the date in a cookie, or in your database if people log in.
</p>

<p>
This goes in Application.cfc, or Application.bx in BoxLang. It reads the old date when a new session starts, and then saves the new one:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	this.name = "myApplication";
	this.sessionManagement = true;

	function onSessionStart() {
		if (structKeyExists(cookie, "lastVisit") and isDate(cookie.lastVisit)) {
			session.previousVisit = parseDateTime(cookie.lastVisit);
		}
		cfcookie(name = "lastVisit", value = dateTimeFormat(now(), "yyyy-mm-dd HH:nn:ss"),
			expires = 365, httpOnly = true, sameSite = "Lax");
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	this.name = "myApplication";
	this.sessionManagement = true;

	function onSessionStart() {
		if ( cookie.keyExists( "lastVisit" ) &amp;&amp; isDate( cookie.lastVisit ) ) {
			session.previousVisit = parseDateTime( cookie.lastVisit );
		}
		bx:cookie name="lastVisit" value=dateTimeFormat( now(), "yyyy-MM-dd HH:mm:ss" )
			expires="365" httpOnly="true" sameSite="Lax";
	}
}
</code></pre>

<p>
On any page you can then use it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif structKeyExists(session, "previousVisit")&gt;
	&lt;cfoutput&gt;Welcome back. Your last visit was on #dateFormat(session.previousVisit, "mmmm d, yyyy")#.&lt;/cfoutput&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:if session.keyExists( "previousVisit" )&gt;
	&lt;bx:output&gt;Welcome back. Your last visit was on #dateFormat( session.previousVisit, "MMMM d, yyyy" )#.&lt;/bx:output&gt;
&lt;/bx:if&gt;
</code></pre>

<p>
Do not call the session variable <code>lastVisit</code>. Lucee and BoxLang already keep a value with that name in the session, and it holds the time of the current visit.
</p>

<p>
The sample shows the date on which the last visit started. It works per browser, and visitors can change or delete the cookie, so do not use it for anything important.
</p>

<h4>Other ways</h4>

<p>
The first version of this entry set the date in <code>onRequestStart()</code>. That replaces it on every request, so you only ever see the time of the current visit.
</p>

<p>
In CFML, the client scope keeps <code>client.lastVisit</code> for you if you set <code>this.clientManagement = true</code>. It only suits you if you already use that scope.
</p>

<p>
If people log in, add a column such as <code>lastLogin</code> to your table of users. Read it when they log in, and then update it. This is safer than saving the date in <code>onSessionEnd()</code>, which does not run if the server stops.
</p>
