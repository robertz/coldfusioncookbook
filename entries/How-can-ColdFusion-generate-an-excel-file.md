---
title: How can ColdFusion generate an excel file?
date: July 28, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Miscellaneous
permalink: entries/How-can-ColdFusion-generate-an-excel-file.html
entryid: 107
updated: December 30, 2026
tested: CSV samples on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, and the first spreadsheet sample on Adobe ColdFusion 2023. The BoxLang spreadsheet sample was checked against documentation only
---

<h3>How can ColdFusion generate an excel file?</h3>

<p>
If you only need rows and columns, send a CSV file. Excel opens it, and it needs nothing installed on any engine. If you need formatting, formulas or several sheets, create a real <code>.xlsx</code> file.
</p>

<p>
Avoid the old trick of sending an HTML table with an Excel file name. Current versions of Excel warn that the file does not match its extension.
</p>

<h4>CSV in CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset report = queryNew(&quot;month,quantity,sales&quot;, &quot;varchar,integer,integer&quot;, [
	[&quot;January&quot;, 80, 245],
	[&quot;February&quot;, 100, 699]
])&gt;
&lt;cfset newLine = chr(13) &amp; chr(10)&gt;
&lt;cfset csv = &quot;Month,Quantity,Sales&quot; &amp; newLine&gt;
&lt;cfloop query=&quot;report&quot;&gt;
	&lt;cfset csv = csv &amp; &quot;&quot;&quot;&quot; &amp; replace(report.month, &quot;&quot;&quot;&quot;, &quot;&quot;&quot;&quot;&quot;&quot;, &quot;all&quot;) &amp; &quot;&quot;&quot;,&quot;&gt;
	&lt;cfset csv = csv &amp; report.quantity &amp; &quot;,&quot; &amp; report.sales &amp; newLine&gt;
&lt;/cfloop&gt;
&lt;cfheader name=&quot;Content-Disposition&quot; value=&quot;attachment; filename=&quot;&quot;sales.csv&quot;&quot;&quot;&gt;
&lt;cfcontent type=&quot;text/csv; charset=utf-8&quot; reset=&quot;true&quot;&gt;&lt;cfoutput&gt;#csv#&lt;/cfoutput&gt;
</code></pre>

<h4>CSV in BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	report = queryNew( &quot;month,quantity,sales&quot;, &quot;varchar,integer,integer&quot;, [
		[ &quot;January&quot;, 80, 245 ],
		[ &quot;February&quot;, 100, 699 ]
	] );
	newLine = char( 13 ) &amp; char( 10 );
	csv     = &quot;Month,Quantity,Sales&quot; &amp; newLine;
	for ( row in report ) {
		csv &amp;= &quot;&quot;&quot;&quot; &amp; row.month.replace( &quot;&quot;&quot;&quot;, &quot;&quot;&quot;&quot;&quot;&quot;, &quot;all&quot; ) &amp; &quot;&quot;&quot;,&quot;;
		csv &amp;= row.quantity &amp; &quot;,&quot; &amp; row.sales &amp; newLine;
	}
	bx:header name=&quot;Content-Disposition&quot; value=&quot;attachment; filename=&quot;&quot;sales.csv&quot;&quot;&quot;;
	bx:content type=&quot;text/csv; charset=utf-8&quot; reset=&quot;true&quot;;
	writeOutput( csv );
&lt;/bx:script&gt;
</code></pre>

<p>
Put quotes around text values and double any quotes inside them, as above, so that commas in the data do not start a new column. If the text comes from users, also watch for values that start with =, +, - or @, because Excel can run them as formulas.
</p>

<h4>A real .xlsx file</h4>

<p>
Adobe ColdFusion has spreadsheet functions:
</p>

<pre><code class="language-markup">&lt;cfset sheet = spreadsheetNew(&quot;Sales&quot;, true)&gt;
&lt;cfset spreadsheetAddRow(sheet, &quot;Month,Quantity,Sales&quot;)&gt;
&lt;cfset spreadsheetAddRows(sheet, report)&gt;
&lt;cfset spreadsheetAddRow(sheet, &quot;Total&quot;)&gt;
&lt;cfset spreadsheetSetCellFormula(sheet, &quot;SUM(B2:B3)&quot;, 4, 2)&gt;
&lt;cfset spreadsheetSetCellFormula(sheet, &quot;SUM(C2:C3)&quot;, 4, 3)&gt;
&lt;cfset spreadsheetWrite(sheet, expandPath(&quot;sales.xlsx&quot;), true)&gt;
</code></pre>

<p>
The last row holds formulas, so Excel adds up the columns itself. The two numbers after each formula are the row and the column.
</p>

<p>
BoxLang has a spreadsheet module:
</p>

<pre><code class="language-markup">&lt;bx:script&gt;
	Spreadsheet( expandPath( &quot;sales.xlsx&quot; ) )
		.setRowData( 1, [ &quot;Month&quot;, &quot;Quantity&quot;, &quot;Sales&quot; ] )
		.addRow( [ &quot;January&quot;, 80, 245 ] )
		.addRow( [ &quot;February&quot;, 100, 699 ] )
		.save();
&lt;/bx:script&gt;
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> the functions need the spreadsheet package. If it is missing, install it with the ColdFusion package manager: <code>cfpm install spreadsheet</code>.</li>
<li><b>Lucee:</b> spreadsheet functions are not built in. The open source <a href="https://github.com/cfsimplicity/spreadsheet-cfml">spreadsheet-cfml</a> library adds them, and also runs on Adobe ColdFusion.</li>
<li><b>BoxLang:</b> the <a href="https://boxlang.ortusbooks.com/boxlang-+-++/modules/bx-spreadsheet">bx-spreadsheet</a> module needs a BoxLang+ subscription, with a limited trial.</li>
</ul>
