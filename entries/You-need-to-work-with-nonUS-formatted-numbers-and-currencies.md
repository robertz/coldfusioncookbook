---
title: You need to work with non-US formatted numbers and currencies.
date: January 12, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Numbers
permalink: entries/You-need-to-work-with-nonUS-formatted-numbers-and-currencies.html
entryid: 19
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to work with non-US formatted numbers and currencies.</h3>

<p>
Functions that start with ls follow a locale, which is a language and country code such as de_DE or nl_BE. You can pass the locale to each function:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
#lsNumberFormat(1537.5, ",.00", "de_DE")#&lt;br&gt;
#lsCurrencyFormat(1537.5, "local", "de_DE")#&lt;br&gt;
#lsParseNumber("1.537,50", "de_DE")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
#lsNumberFormat( 1537.5, ",.00", "de_DE" )#&lt;br&gt;
#lsCurrencyFormat( 1537.5, "local", "de_DE" )#&lt;br&gt;
#lsParseNumber( "1.537,50", "de_DE" )#
&lt;/bx:output&gt;
</code></pre>

<p>
Both print:
</p>

<pre><code class="language-markup">1.537,50
1.537,50 €
1537.5
</code></pre>

<p>
Use <code>lsParseNumber()</code> on numbers that people type in their own format, before you calculate with them or store them.
</p>

<p>
If a whole page uses one locale, call <code>setLocale("de_DE")</code> at the top and leave the locale out of the functions. The setting lasts for the current request.
</p>

<p>
A locale changes how an amount is written, not what it is worth. Always store the currency next to the amount.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>International format:</b> <code>lsCurrencyFormat(1537.5, "international", "de_DE")</code> uses the letters EUR, but their place differs: EUR1.537,50 in Adobe ColdFusion, EUR 1.537,50 in Lucee and 1.537,50 EUR in BoxLang.</li>
<li><b>Euro function:</b> <code>lsEuroCurrencyFormat()</code> is not needed any more, because <code>lsCurrencyFormat()</code> uses the euro sign for euro countries. BoxLang does not have it.</li>
</ul>
