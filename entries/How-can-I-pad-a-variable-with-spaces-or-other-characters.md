---
title: How can I pad a variable with spaces or other characters?
date: September 5, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Display and Layout
- Strings
permalink: entries/How-can-I-pad-a-variable-with-spaces-or-other-characters.html
entryid: 108
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I pad a variable with spaces or other characters?</h3>

<p>
Use <code>lJustify()</code> to add spaces after the text, or <code>rJustify()</code> to add them in front. The number is the total length you want:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;
[#lJustify("name", 10)#]
[#rJustify("name", 10)#]
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;
[#lJustify( "name", 10 )#]
[#rJustify( "name", 10 )#]
&lt;/bx:output&gt;
</code></pre>

<p>
A browser shows several spaces as one. You will only see the difference in plain text, such as an email or a file, or inside a <code>&lt;pre&gt;</code> element.
</p>

<p>
For other characters, use <code>repeatString()</code>. Add enough of them, and cut the result to the length you need:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset label = "name"&gt;
&lt;cfoutput&gt;
#left(label &amp; repeatString(".", 10), 10)#
#right(repeatString("0", 6) &amp; 42, 6)#
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:set label = "name"&gt;
&lt;bx:output&gt;
#left( label &amp; repeatString( ".", 10 ), 10 )#
#right( repeatString( "0", 6 ) &amp; 42, 6 )#
&lt;/bx:output&gt;
</code></pre>

<p>
The first line prints name...... and the second prints 000042. Text that is longer than the length you ask for is cut off.
</p>

<h4>Without cutting</h4>

<p>
This function leaves longer text as it is:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	function printWithPad(required string text, required numeric size, string padCharacter = "-") {
		if (len(arguments.text) &gt;= arguments.size) {
			return arguments.text;
		}
		return arguments.text &amp; repeatString(arguments.padCharacter, arguments.size - len(arguments.text));
	}

	writeOutput(printWithPad("name:", 10) &amp; "Ann&lt;br&gt;");
	writeOutput(printWithPad("international:", 10) &amp; "yes");
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	function printWithPad( required string text, required numeric size, string padCharacter = "-" ) {
		if ( arguments.text.len() &gt;= arguments.size ) {
			return arguments.text;
		}
		return arguments.text &amp; repeatString( arguments.padCharacter, arguments.size - arguments.text.len() );
	}

	writeOutput( printWithPad( "name:", 10 ) &amp; "Ann&lt;br&gt;" );
	writeOutput( printWithPad( "international:", 10 ) &amp; "yes" );
&lt;/bx:script&gt;
</code></pre>

<p>
This prints name:-----Ann and international:yes.
</p>

<h4>Other cases</h4>

<p>
To add a fixed number of characters, whatever the length, use <code>"name" &amp; repeatString("-", 5)</code>.
</p>

<p>
For numbers, <code>numberFormat(42, "000000")</code> puts zeros in front, and prints 000042.
</p>
