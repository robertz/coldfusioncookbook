---
title: How can I access/call functions in .Net classes?
date: December 19, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Miscellaneous
permalink: entries/How-can-I-accesscall-functions-in-Net-classes.html
entryid: 138
updated: December 30, 2026
tested: the command sample ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20 with another program. The sample that loads a .NET class was checked against documentation only
---

<h3>How can I access/call functions in .Net classes?</h3>

<p>
The way that works on every engine and operating system is to keep the two apart. Put the .NET code behind a small web service, and call it over HTTP:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfhttp url="http://localhost:5000/price?item=42" result="answer" timeout="5"&gt;
&lt;cfset price = deserializeJSON(answer.fileContent).price&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	bx:http url="http://localhost:5000/price?item=42" result="answer" timeout="5";
	price = jsonDeserialize( answer.fileContent ).price;
&lt;/bx:script&gt;
</code></pre>

<p>
A few lines of ASP.NET are enough for such a service. You can test each side alone, and an error in one does not stop the other.
</p>

<p>
For something that runs now and then, make a console program and start it. It prints the answer, and you read it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfexecute name="C:\tools\PriceTool.exe" arguments="42" variable="answer" timeout="10"&gt;&lt;/cfexecute&gt;
&lt;cfoutput&gt;#encodeForHTML(trim(answer))#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:execute name="C:\tools\PriceTool.exe" arguments="42" variable="answer" timeout="10" /&gt;
&lt;bx:output&gt;#encodeForHTML( trim( answer ) )#&lt;/bx:output&gt;
</code></pre>

<p>
Never build the arguments from text that a visitor sent.
</p>

<h4>Directly in Adobe ColdFusion</h4>

<p>
Adobe ColdFusion can load a .NET class into your code. You name the assembly file and the class:
</p>

<pre><code class="language-markup">&lt;cfobject type=".NET" name="calculator"
	class="MyCompany.Calculator" assembly="C:\net\Calculator.dll"&gt;
&lt;cfset result = calculator.add(2, 3)&gt;
</code></pre>

<p>
This needs the .NET integration service on the server. Fields of the class are read with <code>Get_name()</code> and changed with <code>Set_name()</code>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Lucee and BoxLang:</b> cannot load .NET classes themselves. Use one of the first two ways.</li>
</ul>
