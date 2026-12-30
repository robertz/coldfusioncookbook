---
title: How do I process CF code contained in a string (eg. text field in DB)?
date: May 31, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
- Miscellaneous
permalink: entries/How-do-I-process-CF-code-contained-in-a-string-eg-text-field-in-DB.html
entryid: 94
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. The queries were checked against documentation only
---

<h3>How do I process CF code contained in a string (eg. text field in DB)?</h3>

<p>
Think twice before you do. Whoever can change that text can run any code on your server, read your files and empty your database. Most of the time you only want to fill in some values, and that is easy to do safely.
</p>

<h4>Fill in values</h4>

<p>
Put markers in the text and replace them:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset template = "Dear {{name}}, your order {{orderID}} is on its way."&gt;
&lt;cfset fields = { "name": "Ann", "orderID": 1042 }&gt;
&lt;cfloop collection="#fields#" item="fieldName"&gt;
	&lt;cfset template = replaceNoCase(template, "{{#fieldName#}}", fields[fieldName], "all")&gt;
&lt;/cfloop&gt;
&lt;cfoutput&gt;#encodeForHTML(template)#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	template = "Dear {{name}}, your order {{orderID}} is on its way.";
	fields   = { "name": "Ann", "orderID": 1042 };
	fields.each( ( fieldName, fieldValue ) =&gt; {
		template = template.replaceNoCase( "{{#fieldName#}}", fieldValue, "all" );
	} );
	writeOutput( encodeForHTML( template ) );
&lt;/bx:script&gt;
</code></pre>

<p>
The people who write the text can only use the markers you allow, and nothing in it is run as code.
</p>

<h4>Run the code</h4>

<p>
If only you and your team can write the code, save it to a file, include it and delete it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset codeText = "&lt;cfset total = 2 + 3&gt;&lt;cfoutput&gt;##total##&lt;/cfoutput&gt;"&gt;
&lt;cfset fileName = "run_" &amp; createUUID() &amp; ".cfm"&gt;
&lt;cfset fileWrite(expandPath(fileName), codeText)&gt;
&lt;cftry&gt;
	&lt;cfinclude template="#fileName#"&gt;
	&lt;cffinally&gt;
		&lt;cfset fileDelete(expandPath(fileName))&gt;
	&lt;/cffinally&gt;
&lt;/cftry&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	codeText = "&lt;bx:set total = 2 + 3&gt;&lt;bx:output&gt;##total##&lt;/bx:output&gt;";
	fileName = "run_" &amp; createUUID() &amp; ".bxm";
	fileWrite( expandPath( fileName ), codeText );
	try {
		include template="#fileName#";
	} finally {
		fileDelete( expandPath( fileName ) );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
If the text is in a database, read it first, and use the column in place of the text above:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfquery name="snippet" datasource="myDatasource"&gt;
	SELECT code
	FROM snippets
	WHERE id = &lt;cfqueryparam value="1" cfsqltype="integer"&gt;
&lt;/cfquery&gt;
&lt;cfset codeText = snippet.code&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	snippet = queryExecute(
		"SELECT code FROM snippets WHERE id = :id",
		{ id: { value: 1, sqltype: "integer" } },
		{ datasource: "myDatasource" }
	);
	codeText = snippet.code;
&lt;/bx:script&gt;
</code></pre>

<p>
Every new file has to be compiled, so this is slow. If the same code runs often, keep the file and only write it again when the text changes. Then ask yourself whether it should be a normal file in your project.
</p>
