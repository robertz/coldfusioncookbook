---
title: How can I tell if a user has JavaScript enabled?
date: June 13, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- JavaScript
permalink: entries/How-can-I-tell-if-a-user-has-JavaScript-enabled.html
entryid: 99
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I tell if a user has JavaScript enabled?</h3>

<p>
The server cannot see it, so let the page find out. The easiest way is to show a message only to people without JavaScript:
</p>

<pre><code class="language-markup">&lt;noscript&gt;
	&lt;p&gt;This page needs JavaScript. Please switch it on in your browser.&lt;/p&gt;
&lt;/noscript&gt;
</code></pre>

<p>
To send these people to another page, put this in the head of the page:
</p>

<pre><code class="language-markup">&lt;noscript&gt;
	&lt;meta http-equiv="refresh" content="0; url=/no-script.html"&gt;
&lt;/noscript&gt;
</code></pre>

<p>
Only do that if the page is of no use without JavaScript. Some search engines do not run scripts, and would follow it too.
</p>

<p>
If the server needs to know, set a cookie with JavaScript:
</p>

<pre><code class="language-markup">&lt;script&gt;
	document.cookie = "hasScript=1; path=/; SameSite=Lax";
&lt;/script&gt;
</code></pre>

<p>
On the next page, look for it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif structKeyExists(cookie, "hasScript")&gt;
	JavaScript is on.
&lt;cfelse&gt;
	JavaScript is off, or this is the first page.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	if ( cookie.keyExists( "hasScript" ) ) {
		writeOutput( "JavaScript is on." );
	} else {
		writeOutput( "JavaScript is off, or this is the first page." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The cookie is also missing if the browser refuses cookies.
</p>

<p>
It is usually better not to ask at all. Build the page so that the important things work without JavaScript, such as links and forms that are sent to the server. Then add the extras with a script. Very few people switch JavaScript off, but scripts also fail to load on slow connections.
</p>
