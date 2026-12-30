---
title: You need to determine whether a string or numeric value is a valid date object.
date: January 5, 2006
author: Rob Brooks-Bilson
authorwebsite: http://www.brooks-bilson.com/blogs/rob/
categories:
- Dates/Times
permalink: entries/You-need-to-determine-whether-a-string-or-numeric-value-is-a-valid-date-object.html
entryid: 4
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>You need to determine whether a string or numeric value is a valid date object.</h3>

<p>
<code>isDate()</code> tells you whether the engine can turn a value into a date:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
#isDate("2026-12-31")#&lt;br&gt;
#isDate("December 31, 2026")#&lt;br&gt;
#isDate("banana")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
#isDate( "2026-12-31" )#&lt;br&gt;
#isDate( "December 31, 2026" )#&lt;br&gt;
#isDate( "banana" )#
&lt;/bx:output&gt;
</code></pre>

<p>
The first two are true and the last is false. Adobe ColdFusion prints YES and NO.
</p>

<p>
<code>isDate()</code> is generous. It says yes to a time on its own, such as 19:00, and to 31/12/2026 even though it is not a US date. To check what a user typed, name the format you want and see whether it can be read:
</p>

<pre><code class="language-markup">&lt;cfscript&gt;
	function isIsoDate(required string value) {
		try {
			var parsed = parseDateTime(arguments.value, "yyyy-MM-dd");
			return dateFormat(parsed, "yyyy-mm-dd") == arguments.value;
		} catch (any e) {
			return false;
		}
	}
	writeOutput(isIsoDate("2026-12-31") &amp; " " &amp; isIsoDate("2026-02-30"));
&lt;/cfscript&gt;
</code></pre>

<p>
The same function in BoxLang:
</p>

<pre><code class="language-markup">&lt;bx:script&gt;
	function isIsoDate( required string value ) {
		try {
			var parsed = parseDateTime( arguments.value, "yyyy-MM-dd" );
			return dateFormat( parsed, "yyyy-MM-dd" ) == arguments.value;
		} catch ( any e ) {
			return false;
		}
	}
	writeOutput( isIsoDate( "2026-12-31" ) &amp; " " &amp; isIsoDate( "2026-02-30" ) );
&lt;/bx:script&gt;
</code></pre>

<p>
Printing the date again and comparing it catches days that do not exist, such as February 30.
</p>

<h4>Numeric values</h4>

<p>
Engines also store dates as a number, the days since the end of 1899. <code>isNumericDate()</code> tells you whether a number can be such a date:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
#isNumericDate(37621.79167)#&lt;br&gt;
#isNumericDate(-1)#&lt;br&gt;
#isNumericDate("banana")#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
#isNumericDate( 37621.79167 )#&lt;br&gt;
#isNumericDate( -1 )#&lt;br&gt;
#isNumericDate( "banana" )#
&lt;/bx:output&gt;
</code></pre>

<p>
The first two are true and the last is false. In CFML, 37621.79167 is 7 in the evening on December 31, 2002. Almost any number is a valid date, so this does not tell you whether the date makes sense. <code>isDate()</code> is false for these numbers in Adobe ColdFusion and Lucee.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Numbers as dates:</b> BoxLang 1.20 says that the number is valid, but <code>dateTimeFormat()</code> gives an error for it.</li>
<li><b>Impossible dates:</b> <code>isDate("2026-02-30")</code> is false in Adobe ColdFusion and Lucee, but true in BoxLang.</li>
<li><b>Short times:</b> <code>isDate("7pm")</code> is true in Adobe ColdFusion only.</li>
<li><b>By locale:</b> CFML also has <code>lsIsDate("31/12/2026", "en_GB")</code>. BoxLang does not have it without the bx-compat-cfml module.</li>
</ul>
