---
title: How can I validate a password to make sure it contains numbers and letters and is at least X characters long?
date: October 19, 2006
author: Christopher Legge
authorwebsite: 
categories:
- Forms
- Strings
permalink: entries/How-can-I-validate-a-password-to-make-sure-it-contains-numbers-and-letters-and-is-at-least-X-characters-long.html
entryid: 115
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I validate a password to make sure it contains numbers and letters and is at least X characters long?</h3>

<p>
Check the length with <code>len()</code>, and look for a letter and a number with <code>reFind()</code>:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset newPassword = "correct horse 7"&gt;

&lt;cfif len(newPassword) lt 12&gt;
	Please use at least 12 characters.
&lt;cfelseif not reFind("[A-Za-z]", newPassword) or not reFind("[0-9]", newPassword)&gt;
	Please use at least one letter and one number.
&lt;cfelse&gt;
	That password is fine.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	newPassword = "correct horse 7";

	if ( newPassword.len() &lt; 12 ) {
		writeOutput( "Please use at least 12 characters." );
	} else if ( !newPassword.reFind( "[A-Za-z]" ) || !newPassword.reFind( "[0-9]" ) ) {
		writeOutput( "Please use at least one letter and one number." );
	} else {
		writeOutput( "That password is fine." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Three simple checks are easier to read than one long regular expression, and you can say what is wrong.
</p>

<h4>If you used the older code</h4>

<p>
The first version of this entry had the expression <code>^[[:alnum:]]{6,15}$</code>. It only checks that there are 6 to 15 letters or numbers. It accepts abcdefgh, which has no number, and refuses every password with a space or a special character. If you copied it, replace it.
</p>

<h4>What makes a good rule</h4>

<p>
Length helps far more than special characters. Current advice, such as <a href="https://pages.nist.gov/800-63-4/sp800-63b.html">the guidelines from NIST</a>, is to ask for a long password, allow every character including spaces, and refuse passwords that are known from data leaks. Rules about letters and numbers mostly lead to passwords like Password1.
</p>

<p>
Do not set a low maximum length. 64 characters or more is reasonable.
</p>

<h4>Saving it</h4>

<p>
Never store the password itself. Store a slow, salted hash. <code>generatePBKDFKey()</code> is available on all three engines:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset salt = generateSecretKey("AES", 128)&gt;
&lt;cfset passwordHash = generatePBKDFKey("PBKDF2WithHmacSHA256", "correct horse 7", salt, 600000, 256)&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	salt         = generateSecretKey( "AES", 128 );
	passwordHash = generatePBKDFKey( "PBKDF2WithHmacSHA256", "correct horse 7", salt, 600000, 256 );
&lt;/bx:script&gt;
</code></pre>

<p>
Save the salt next to the hash. When somebody logs in, make the hash again from the same salt and compare the two.
</p>
