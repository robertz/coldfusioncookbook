---
title: How do I return a query from an Excel file?
date: February 9, 2007
author: Kyle Hayes
authorwebsite: http://www.kylehayes.info/
categories:
- Database / SQL
- File and Directory Access
permalink: entries/How-do-I-return-a-query-from-an-Excel-file.html
entryid: 114
updated: December 30, 2026
tested: the Adobe ColdFusion sample ran on Adobe ColdFusion 2023. The BoxLang module and the library for Lucee were checked against documentation only
---

<h3>How do I return a query from an Excel file?</h3>

<p>
Use the spreadsheet support of your engine. The older way, a Java bridge to an ODBC driver, no longer works, because Java 8 removed the bridge.
</p>

<h4>Adobe ColdFusion</h4>

<pre><code class="language-markup">&lt;cfspreadsheet action="read" src="#expandPath("products.xlsx")#" sheetname="Products" headerrow="1" excludeHeaderRow="true" query="products"&gt;
&lt;cfoutput query="products"&gt;#encodeForHTML(products.name)#&lt;br&gt;&lt;/cfoutput&gt;
</code></pre>

<p>
The headerrow attribute takes the column names from the first row. Without it, the columns are called col_1, col_2 and so on.
</p>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	products = Spreadsheet( expandPath( "products.xlsx" ) ).toQuery();
	for ( product in products ) {
		writeOutput( encodeForHTML( product.name ) &amp; "&lt;br&gt;" );
	}
&lt;/bx:script&gt;
</code></pre>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> <code>&lt;cfspreadsheet&gt;</code> needs the spreadsheet package: <code>cfpm install spreadsheet</code>.</li>
<li><b>Lucee:</b> use the open source <a href="https://github.com/cfsimplicity/spreadsheet-cfml">spreadsheet-cfml</a> library, which can read a file into a query. It also runs on Adobe ColdFusion.</li>
<li><b>BoxLang:</b> the <a href="https://boxlang.ortusbooks.com/boxlang-+-++/modules/bx-spreadsheet">bx-spreadsheet</a> module needs a BoxLang+ subscription, with a limited trial.</li>
</ul>

<p>
If you control where the file comes from, ask for CSV instead. It can be read without any add-on.
</p>
