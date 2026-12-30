---
title: How do I consume SSL encrypted content with CFHTTP?
date: June 30, 2013
author: Joshua Miller
authorwebsite: http://www.jo5h.com
categories:
- Security
permalink: entries/How-Do-I-Consume-SSL-Encrypted-Content-with-CFHTTP.html
entryid: 156
updated: December 30, 2026
tested: the import ran on a copy of the certificate file of Java 21, with a certificate made for the test
---

<h3>How Do I Consume SSL Encrypted Content with CFHTTP?</h3>

<p>
For most sites you do not have to do anything. Java, which all three engines run on, already trusts the well-known certificate authorities. Just use an https address with <code>&lt;cfhttp&gt;</code> or <code>&lt;bx:http&gt;</code>.
</p>

<p>
You only need more if you see an error such as "unable to find valid certification path to requested target" or "peer not authenticated". It usually has one of these causes:
</p>

<ul>
<li><b>An old Java version.</b> It does not know newer certificate authorities. Update Java first, as this often solves it.</li>
<li><b>A missing intermediate certificate.</b> The other site is set up wrongly. Browsers hide the problem, but Java does not. Ask the owner to fix it.</li>
<li><b>A private certificate.</b> The site signs its own certificate, or your company has its own authority. Then add the certificate to Java yourself.</li>
</ul>

<h4>Add a certificate to Java</h4>

<p>
First save the certificate to a file. If you have OpenSSL:
</p>

<pre><code class="language-markup">openssl s_client -connect service.example.com:443 -servername service.example.com -showcerts
</code></pre>

<p>
Copy the block from BEGIN CERTIFICATE to END CERTIFICATE into a file called service.pem. Ask the owner of the site to confirm the fingerprint, so that you know you have the right one.
</p>

<p>
Without OpenSSL, you can use a browser. Open the site, click the icon to the left of the address and look for the certificate. Its Details tab has a button to export or copy it to a file. Safari has no such button, but you can drag the picture of the certificate to a folder. Keytool can read .pem, .cer, .crt and .der files.
</p>

<p>
Then import it with keytool, which comes with Java:
</p>

<pre><code class="language-markup">keytool -importcert -alias service-example -file service.pem -keystore "PATH/TO/lib/security/cacerts" -storepass changeit
</code></pre>

<p>
<code>changeit</code> is the standard password of that file. Restart the engine afterwards.
</p>

<p>
The file must belong to the Java that runs your engine. This prints where that is:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;#createObject("java", "java.lang.System").getProperty("java.home")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;#createObject( "java", "java.lang.System" ).getProperty( "java.home" )#&lt;/bx:output&gt;
</code></pre>

<p>
Add the lib/security/cacerts part to that path, or jre/lib/security/cacerts for Java 8. The import is lost when you replace Java with a new version, so keep the file and write down what you did.
</p>

<p>
Do not switch off the certificate check to get rid of the error. That lets others read and change what you send.
</p>
