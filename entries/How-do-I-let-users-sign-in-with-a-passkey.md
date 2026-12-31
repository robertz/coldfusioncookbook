---
title: How do I let users sign in with a passkey?
date: December 31, 2026
author: Robert Zehnder
authorwebsite: https://github.com/robertz
categories:
- Security
permalink: entries/How-do-I-let-users-sign-in-with-a-passkey.html
entryid: 157
updated: December 31, 2026
tested: Adobe ColdFusion 2025 Update 15 and BoxLang 1.20 with bx-passkeys 0.4.0, on localhost with the virtual authenticator of Chrome and a Derby database. The Lucee notes were checked against documentation only
---

<h3>How do I let users sign in with a passkey?</h3>

<p>
With a passkey, the device of the user keeps a private key, and your site stores only the matching public key. The user unlocks the device with a fingerprint, a face or a PIN, and there is no password to steal.
</p>

<p>
There are two steps. A user who is already signed in adds a passkey, and can sign in with it from then on. Adobe ColdFusion has functions for this since ColdFusion 2025 Update 8. BoxLang needs a module. Lucee has nothing ready to use, see the notes at the end.
</p>

<h4>Adobe ColdFusion 2025</h4>

<p>
First make a service that stores the passkeys. Save this as <code>PasskeyService.cfc</code> in the root of your site. The datasource must exist in the ColdFusion Administrator, and the table <code>passkey_credentials</code> is created on first use:
</p>

<pre><code class="language-markup">component extends="CFIDE.passkey.DatabasePasskey" {
	this.rpId = "localhost";
	variables.datasourceName = "app";
}
</code></pre>

<p>
<code>rpId</code> is the domain of your site, such as <code>example.com</code>. Use the same value in all the files.
</p>

<p>
This page adds a passkey. Only show it to users who are signed in, and take the name from the session, never from a form or the URL:
</p>

<pre><code class="language-markup">&lt;cfset passkeyRegister(
	{ name: session.username, rpName: "My site", rpId: "localhost", requireResidentKey: true, userVerification: "required" },
	{ service: "/PasskeyService.cfc", redirectUrl: "/passkey-done.cfm", errorHandler: "passkeyFailed" }
)&gt;

&lt;button onclick="CFPasskey.startRegistration().catch(() =&gt; {})"&gt;Add a passkey&lt;/button&gt;
&lt;p id="message"&gt;&lt;/p&gt;

&lt;script&gt;
function passkeyFailed(problem) {
	document.getElementById("message").textContent = problem.error;
}
&lt;/script&gt;
</code></pre>

<p>
A site can only offer a passkey without asking for a name first if the device has stored it in full. That is what <code>requireResidentKey</code> asks for.
</p>

<p>
The sign-in page looks almost the same:
</p>

<pre><code class="language-markup">&lt;cfset passkeyAuthenticate(
	{ rpId: "localhost", userVerification: "required" },
	{ service: "/PasskeyService.cfc", redirectUrl: "/passkey-done.cfm", errorHandler: "passkeyFailed" }
)&gt;

&lt;button onclick="CFPasskey.startAuthentication().catch(() =&gt; {})"&gt;Sign in with a passkey&lt;/button&gt;
&lt;p id="message"&gt;&lt;/p&gt;

&lt;script&gt;
function passkeyFailed(problem) {
	document.getElementById("message").textContent = problem.error;
}
&lt;/script&gt;
</code></pre>

<p>
Both pages continue to <code>passkey-done.cfm</code>, with a token that works once:
</p>

<pre><code class="language-markup">&lt;cfparam name="url.passkey_token" default=""&gt;
&lt;cfset result = passkeyGetResult(url.passkey_token)&gt;

&lt;cfif result.success and result.action eq "authentication"&gt;
	&lt;cfset sessionRotate()&gt;
	&lt;cfset session.username = result.username&gt;
	&lt;p&gt;Welcome back!&lt;/p&gt;
&lt;cfelseif result.success and result.action eq "registration"&gt;
	&lt;p&gt;Your passkey is saved.&lt;/p&gt;
&lt;cfelse&gt;
	&lt;p&gt;That did not work. Please try again.&lt;/p&gt;
&lt;/cfif&gt;
</code></pre>

<p>
Always check <code>result.action</code>. Without it, somebody who only added a passkey would also be signed in. Find the user by <code>result.username</code>. The <code>userId</code> gets a number at the end when somebody adds a second passkey.
</p>

<h4>BoxLang</h4>

<p>
Install the module <code>bx-passkeys</code>, which was written by the author of this entry: <code>install-bx-module bx-passkeys</code>. Create its table with the script for your database in the <code>sql</code> folder of the module, and copy <code>client/passkeys.js</code> to the <code>js</code> folder of your site. The module uses the default datasource of your application.
</p>

<p>
Save this as <code>passkeys.bxm</code>. It answers the calls from the browser:
</p>

<pre><code class="language-markup">&lt;bx:script&gt;
	passkeys = passkeyRelyingParty( { rpId: "localhost", rpName: "My site", userVerification: "required" } );
	body     = toString( getHTTPRequestData().content );
	answer   = isJSON( body ) ? jsonDeserialize( body ) : {};
	reply    = {};
	step     = url.step ?: "";

	try {
		if ( step.startsWith( "register" ) &amp;&amp; !session.keyExists( "userId" ) ) {
			throw( type = "Passkeys.Invalid", message = "Sign in first." );
		}
		switch ( step ) {
			case "registerOptions":
				reply = passkeys.registrationOptions( { id: session.userId, name: session.username }, session );
				break;
			case "register":
				passkeys.register( { id: session.userId }, session, answer );
				reply = { message: "Your passkey is saved." };
				break;
			case "signInOptions":
				reply = passkeys.signInOptions( session );
				break;
			case "signIn":
				result = passkeys.verify( session, answer );
				sessionRotate();
				session.userId = result.userId;
				reply = { message: "Welcome back!" };
				break;
		}
	} catch ( "Passkeys.Invalid" e ) {
		bx:header statusCode="400";
		reply = { message: e.message };
	}

	bx:content type="application/json" reset="true";
	writeOutput( jsonSerialize( reply ) );
&lt;/bx:script&gt;
</code></pre>

<p>
And this is the page with the buttons. In a real site, the first one belongs on the account page and the second one on the sign-in page:
</p>

<pre><code class="language-markup">&lt;button id="add"&gt;Add a passkey&lt;/button&gt;
&lt;button id="signIn"&gt;Sign in with a passkey&lt;/button&gt;
&lt;p id="message"&gt;&lt;/p&gt;

&lt;script type="module"&gt;
import { createPasskey, signWithPasskey } from "/js/passkeys.js";

const post = (step, body = {}) =&gt; fetch("/passkeys.bxm?step=" + step, {
	method: "POST",
	headers: { "Content-Type": "application/json" },
	body: JSON.stringify(body)
}).then(async (response) =&gt; {
	const reply = await response.json();
	if (!response.ok) throw new Error(reply.message);
	return reply;
});

const show = (reply) =&gt; document.getElementById("message").textContent = reply.message;

const add = async () =&gt; {
	const answer = await createPasskey(await post("registerOptions"));
	if (answer) show(await post("register", answer));
};

const signIn = async () =&gt; {
	const answer = await signWithPasskey(await post("signInOptions"));
	if (answer) show(await post("signIn", answer));
};

document.getElementById("add").onclick = () =&gt; add().catch(show);
document.getElementById("signIn").onclick = () =&gt; signIn().catch(show);
&lt;/script&gt;
</code></pre>

<h4>Before you go live</h4>

<ul>
<li>Use HTTPS. Browsers only allow passkeys on a secure page, or on <code>localhost</code>. See <a href="/entries/How-do-you-force-an-application-to-use-SSL.html">How do you force an application to use SSL?</a></li>
<li>Choose <code>rpId</code> with care. A passkey belongs to that domain, and does not work on another one.</li>
<li>Keep a second way to sign in, such as a link by email, for users who lose their device.</li>
</ul>

<h4>Engine notes</h4>

<ul>
<li>Install the latest update of Adobe ColdFusion 2025. Many of the updates after Update 8 fix security problems.</li>
<li>Without your own service, Adobe ColdFusion uses <code>/CFIDE/passkey/DefaultPasskey.cfc</code>. It keeps the passkeys in files, and Adobe means it for development and single servers only. The browser also has to reach that address, and web servers often block <code>/CFIDE</code>. A service in your own site avoids both problems.</li>
<li>Adobe ColdFusion keeps the open requests in the memory of one server, for 60 seconds. If you have more than one server, choose a shared cache in the ColdFusion Administrator, or send each user to the same server every time.</li>
<li>Lucee has no function that checks a passkey. The Cryptography extension for Lucee 7.0.3 and later can read the keys, but you would have to write all the other checks yourself. For ColdBox applications, the module <a href="https://www.forgebox.io/view/cbsecurity-passkeys">cbsecurity-passkeys</a> does it on Lucee and on older versions of Adobe ColdFusion.</li>
</ul>
