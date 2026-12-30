---
title: You need to generate a unique identification value to track a user.
date: January 13, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/You-need-to-generate-a-unique-identification-value-to-track-a-user.html
entryid: 29
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to generate a unique identification value to track a user.</h3>

<p>
Use <code>createUUID()</code>. It returns a random value that is, for practical purposes, never repeated:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset visitorId = createUUID()&gt;
&lt;cfoutput&gt;#visitorId#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set visitorId = createUUID()&gt;
&lt;bx:output&gt;#visitorId#&lt;/bx:output&gt;
</code></pre>

<p>
The two do not look the same:
</p>

<pre><code class="language-markup">CFML:    69AF6F4E-43D3-4302-89811F9639B14E81
BoxLang: f95964e5-05eb-4e1b-97e2-6e9bf195ca81
</code></pre>

<p>
CFML has its own format with 35 characters in four groups. BoxLang uses the standard format with 36 characters in five groups, which databases such as SQL Server expect. To get the standard format on every engine, ask Java for it:
</p>

<pre><code class="language-markup">&lt;cfset visitorId = createObject("java", "java.util.UUID").randomUUID().toString()&gt;
&lt;cfoutput&gt;#visitorId#&lt;/cfoutput&gt;
</code></pre>

<p>
Do not use a UUID as proof of who someone is. For password reset links and similar secrets, use <code>generateSecretKey("AES", 256)</code>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Checking the value:</b> <code>isValid("uuid", value)</code> in CFML expects the 35 character format, and <code>isValid("guid", value)</code> expects the 36 character one.</li>
<li><b>Column size:</b> allow 36 characters, so that both formats fit.</li>
</ul>
