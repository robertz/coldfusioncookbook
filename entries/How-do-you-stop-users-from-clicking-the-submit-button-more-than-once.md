---
title: How do you stop users from clicking the submit button more than once?
date: January 11, 2006
author: Larry C. Lyons
authorwebsite: http://www.lyonsmorris.com/lyons/
categories:
- Forms
permalink: entries/How-do-you-stop-users-from-clicking-the-submit-button-more-than-once.html
entryid: 25
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do you stop users from clicking the submit button more than once?</h3>

<p>
Disable the button when the form is sent. Listen to the form and not to the button, so that it also works when somebody presses Enter:
</p>

<pre><code class="language-markup">&lt;form action="order.cfm" method="post" id="orderForm"&gt;
	&lt;button id="sendButton"&gt;Place order&lt;/button&gt;
&lt;/form&gt;
&lt;script&gt;
	document.getElementById("orderForm").addEventListener("submit", () =&gt; {
		const button = document.getElementById("sendButton");
		button.disabled = true;
		button.textContent = "Please wait";
	});
&lt;/script&gt;
</code></pre>

<p>
That is a help for the visitor, but not a guarantee. A page can be reloaded, and a request can be sent again. If a second order would do harm, check on the server too.
</p>

<p>
Put a random token in the session and in the form. The page that handles the form accepts each token once:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cflock scope="session" type="exclusive" timeout="5"&gt;
	&lt;cfset isFirst = structKeyExists(session, "orderToken")
		and structKeyExists(form, "orderToken")
		and form.orderToken eq session.orderToken&gt;
	&lt;cfif isFirst&gt;
		&lt;cfset structDelete(session, "orderToken")&gt;
	&lt;/cfif&gt;
&lt;/cflock&gt;

&lt;cfif isFirst&gt;
	Thank you for your order.
&lt;cfelse&gt;
	We already have this order.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	lock scope="session" type="exclusive" timeout="5" {
		isFirst = session.keyExists( "orderToken" )
			&amp;&amp; form.keyExists( "orderToken" )
			&amp;&amp; form.orderToken == session.orderToken;
		if ( isFirst ) {
			session.delete( "orderToken" );
		}
	}

	writeOutput( isFirst ? "Thank you for your order." : "We already have this order." );
&lt;/bx:script&gt;
</code></pre>

<p>
On the page with the form, set <code>session.orderToken</code> to <code>createUUID()</code> and add a hidden field with the same value. The lock makes sure that two requests at the same moment cannot both use the token.
</p>

<p>
The <code>validate="SubmitOnce"</code> option of <code>&lt;cfinput&gt;</code> does the same as the first sample, but only works in Adobe ColdFusion.
</p>
