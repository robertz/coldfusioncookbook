---
title: How can I create a CAPTCHA image with ColdFusion?
date: December 6, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Display and Layout
- Images
permalink: entries/How-can-I-create-a-CAPTCHA-image-with-ColdFusion.html
entryid: 134
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, with the image add-ons of Adobe ColdFusion and BoxLang
---

<h3>How can I create a CAPTCHA image with ColdFusion?</h3>

<p>
Use the captcha action of the image tag. It draws distorted text, which you keep in the session to compare with the answer:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"&gt;
&lt;cfset session.captchaText = ""&gt;
&lt;cfloop from="1" to="5" index="i"&gt;
	&lt;cfset session.captchaText &amp;= mid(letters, randRange(1, len(letters), "SHA1PRNG"), 1)&gt;
&lt;/cfloop&gt;
&lt;cfimage action="captcha" text="#session.captchaText#" width="200" height="60" fontSize="28" difficulty="low"&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
	session.captchaText = "";
	for ( i = 1; i &lt;= 5; i++ ) {
		session.captchaText &amp;= letters.mid( randRange( 1, letters.len(), "SHA1PRNG" ), 1 );
	}
	bx:image action="captcha" text=session.captchaText width="200" height="60" fontSize="28" difficulty="low";
&lt;/bx:script&gt;
</code></pre>

<p>
The picture must be wide enough, or you get an error. This rule is safe on Adobe ColdFusion and Lucee: <code>fontSize</code> times the number of letters times 1.08. Five letters of size 28 need 152 pixels, and fourteen need 424.
</p>

<p>
The letters leave out I, O, 0 and 1, because people mix them up. When the form comes back, compare the answer with the session and then clear it, so that each picture works only once.
</p>

<h4>Before you use one</h4>

<p>
Programs can now read most pictures like this, often better than people can. People who use a screen reader cannot get past them at all. These work better for most forms:
</p>

<ul>
<li>a hidden field that people never see and that simple spam programs fill in</li>
<li>a limit on how often one address can send the form</li>
<li>a service that checks visitors, such as Cloudflare Turnstile, hCaptcha or reCAPTCHA</li>
</ul>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the image package (<code>cfpm install image</code>).</li>
<li><b>BoxLang:</b> needs the bx-image module.</li>
</ul>
