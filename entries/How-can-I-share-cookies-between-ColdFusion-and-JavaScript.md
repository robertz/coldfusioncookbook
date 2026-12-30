---
title: How can I share cookies between ColdFusion and JavaScript?
date: April 3, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- JavaScript
permalink: entries/How-can-I-share-cookies-between-ColdFusion-and-JavaScript.html
entryid: 80
updated: December 30, 2026
tested: the server samples ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I share cookies between ColdFusion and JavaScript?</h3>

<p>
Both can read the same cookies, if you take care of two things: the case of the name and the <code>httpOnly</code> setting.
</p>

<h4>From the server to JavaScript</h4>

<p>
Set a cookie that JavaScript may read, so without <code>httpOnly</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfcookie name="favoriteColor" value="blue" sameSite="Lax" preserveCase="true"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:cookie name="favoriteColor" value="blue" sameSite="Lax"&gt;
</code></pre>

<p>
In JavaScript, find it in <code>document.cookie</code>:
</p>

<pre><code class="language-javascript">function readCookie(name) {
	const row = document.cookie.split("; ").find((item) =&gt; item.startsWith(name + "="));
	return row ? decodeURIComponent(row.slice(name.length + 1)) : null;
}

console.log(readCookie("favoriteColor"));
</code></pre>

<p>
JavaScript sees a difference between capitals and small letters in names.
</p>

<h4>From JavaScript to the server</h4>

<p>
Encode the value, and give the cookie a path so that every page gets it:
</p>

<pre><code class="language-javascript">document.cookie = "pageSize=" + encodeURIComponent("50 items") + "; path=/; max-age=31536000; SameSite=Lax";
</code></pre>

<p>
The next request to the server has it in the cookie scope:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfif structKeyExists(cookie, "pageSize")&gt;
	&lt;cfoutput&gt;#encodeForHTML(cookie.pageSize)#&lt;/cfoutput&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:if cookie.keyExists( "pageSize" )&gt;
	&lt;bx:output&gt;#encodeForHTML( cookie.pageSize )#&lt;/bx:output&gt;
&lt;/bx:if&gt;
</code></pre>

<p>
Visitors can change their cookies, so check the value before you use it. Keep <code>httpOnly</code> on for anything secret, above all for the session cookie. Then a script on your page cannot steal it.
</p>

<p>
If only JavaScript needs the value, use <code>localStorage</code> instead. It is not sent with every request.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion and Lucee:</b> <code>&lt;cfcookie&gt;</code> writes the name in capitals, unless you add <code>preserveCase="true"</code>.</li>
<li><b>BoxLang:</b> keeps the name as you write it.</li>
</ul>
