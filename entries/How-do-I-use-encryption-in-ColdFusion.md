---
title: How do I use encryption in ColdFusion?
date: August 6, 2007
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Security
permalink: entries/How-do-I-use-encryption-in-ColdFusion.html
entryid: 132
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I use encryption in ColdFusion?</h3>

<p>
Make a key with <code>generateSecretKey()</code>, and use it with <code>encrypt()</code> and <code>decrypt()</code>. Always name the algorithm:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset secretKey = generateSecretKey("AES", 256)&gt;

&lt;cfset encrypted = encrypt("4 Privet Drive", secretKey, "AES/CBC/PKCS5Padding", "Base64")&gt;
&lt;cfset original = decrypt(encrypted, secretKey, "AES/CBC/PKCS5Padding", "Base64")&gt;

&lt;cfoutput&gt;#original#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	secretKey = generateSecretKey( "AES", 256 );

	encrypted = encrypt( "4 Privet Drive", secretKey, "AES/CBC/PKCS5Padding", "Base64" );
	original  = decrypt( encrypted, secretKey, "AES/CBC/PKCS5Padding", "Base64" );

	writeOutput( original );
&lt;/bx:script&gt;
</code></pre>

<p>
Without an algorithm, the engines do not agree. Lucee uses <code>CFMX_COMPAT</code>, an old method that is easy to break. Older versions of Adobe ColdFusion did too, but an updated 2023 uses AES. Plain "AES" is also weak, because equal texts give equal results.
</p>

<h4>Keep the key safe</h4>

<p>
Make the key once and store it outside your code and your database, for example in an environment variable. All three engines can read one:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset secretKey = server.system.environment.APP_SECRET_KEY&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set secretKey = server.system.environment.APP_SECRET_KEY&gt;
</code></pre>

<p>
If you lose the key, you lose the data. If somebody steals it, the encryption is worth nothing.
</p>

<h4>Data from older code</h4>

<p>
The first version of this entry called <code>encrypt(text, key)</code> without an algorithm. Data that was saved that way cannot be read with the sample above. Read it with the old key and the name of the old method, and then encrypt it again:
</p>

<pre><code class="language-markup">&lt;cfset original = decrypt(oldValue, oldKey, "CFMX_COMPAT")&gt;
&lt;cfset encrypted = encrypt(original, secretKey, "AES/CBC/PKCS5Padding", "Base64")&gt;
</code></pre>

<p>
Do this in Adobe ColdFusion or Lucee before you move to BoxLang, because BoxLang does not know <code>CFMX_COMPAT</code>.
</p>

<h4>Do not encrypt passwords</h4>

<p>
You never need to read a password back, so store a salted hash instead. <a href="/entries/How-can-I-validate-a-password-to-make-sure-it-contains-numbers-and-letters-and-is-at-least-X-characters-long.html">The entry about passwords</a> shows how. For card numbers, let a payment company store them.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> also accepts <code>AES/GCM/NoPadding</code>, which notices when somebody has changed the encrypted text. Lucee 6.2 and BoxLang 1.20 gave an error with it in our test.</li>
</ul>
