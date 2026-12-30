---
title: How can I generate static HTML from a dynamic ColdFusion page?
date: February 13, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Caching
permalink: entries/How-can-I-generate-static-HTML-from-a-dynamic-ColdFusion-page.html
entryid: 56
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How can I generate static HTML from a dynamic ColdFusion page?</h3>

<p>
Catch the output of the page in a variable, and write it to a file:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfsavecontent variable="pageHTML"&gt;
	&lt;!DOCTYPE html&gt;
	&lt;html lang="en"&gt;
	&lt;head&gt;&lt;title&gt;Recipes&lt;/title&gt;&lt;/head&gt;
	&lt;body&gt;
		&lt;cfoutput&gt;&lt;p&gt;Made on #dateFormat(now(), "yyyy-mm-dd")#&lt;/p&gt;&lt;/cfoutput&gt;
	&lt;/body&gt;
	&lt;/html&gt;
&lt;/cfsavecontent&gt;
&lt;cfset fileWrite(expandPath("recipes.html"), trim(pageHTML), "utf-8")&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:savecontent variable="pageHTML"&gt;
	&lt;!DOCTYPE html&gt;
	&lt;html lang="en"&gt;
	&lt;head&gt;&lt;title&gt;Recipes&lt;/title&gt;&lt;/head&gt;
	&lt;body&gt;
		&lt;bx:output&gt;&lt;p&gt;Made on #dateFormat( now(), "yyyy-MM-dd" )#&lt;/p&gt;&lt;/bx:output&gt;
	&lt;/body&gt;
	&lt;/html&gt;
&lt;/bx:savecontent&gt;
&lt;bx:set fileWrite( expandPath( "recipes.html" ), trim( pageHTML ), "utf-8" )&gt;
</code></pre>

<p>
If the page already exists, you do not have to change it. Ask for it over HTTP and save what comes back:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfhttp url="https://www.example.com/recipes.cfm" result="page" timeout="30"&gt;
&lt;cfif val(page.statusCode) eq 200&gt;
	&lt;cfset fileWrite(expandPath("/recipes.html"), page.fileContent, "utf-8")&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	bx:http url="https://www.example.com/recipes.bxm" result="page" timeout="30";
	if ( val( page.statusCode ) == 200 ) {
		fileWrite( expandPath( "/recipes.html" ), page.fileContent, "utf-8" );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
The check of the status matters. Without it, an error page could replace your good copy.
</p>

<p>
Run this from a scheduled task, or right after somebody changes the content. The web server can send the file by itself, which is very fast and keeps working when the engine is down.
</p>

<p>
If the whole site can be static, a static site generator does this for every page. This cookbook is made that way, with the boxlang-ssg module for BoxLang.
</p>
