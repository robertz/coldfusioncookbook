---
title: How can I get user and Search Engine Friendly URLs?
date: July 6, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Miscellaneous
permalink: entries/How-can-I-get-user-and-Search-Engine-Friendly-URLs.html
entryid: 104
updated: December 30, 2026
tested: the code samples ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, and the Apache rules on Apache 2.4. The nginx rules were checked against documentation only
---

<h3>How can I get user and Search Engine Friendly URLs?</h3>

<p>
You want an address such as /entry/5/mail-a-form and not /index.cfm?event=entry&amp;id=5. Let the web server send every address that is not a real file to one page, and take the address apart there.
</p>

<h4>In the web server</h4>

<p>
For Apache, in a .htaccess file:
</p>

<pre><code class="language-markup">RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.cfm/$1 [L,QSA]
</code></pre>

<p>
For nginx:
</p>

<pre><code class="language-markup">location / {
    try_files $uri $uri/ /index.cfm$uri$is_args$args;
}
</code></pre>

<p>
IIS has a free add-on from Microsoft, called URL Rewrite, with much the same rules. In BoxLang the page is index.bxm.
</p>

<p>
CommandBox, a server for development, has this ready to use: <code>server start rewritesEnable=true</code>.
</p>

<h4>In your code</h4>

<p>
The part after the file name is in <code>cgi.path_info</code>. Treat it as a list with a slash between the items:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset parts = listToArray(cgi.path_info, "/")&gt;

&lt;cfif arrayLen(parts) gte 2 and parts[1] eq "entry" and isValid("integer", parts[2])&gt;
	&lt;cfoutput&gt;Show entry #parts[2]#&lt;/cfoutput&gt;
&lt;cfelse&gt;
	Show the home page
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	parts = cgi.path_info.listToArray( "/" );

	if ( parts.len() &gt;= 2 &amp;&amp; parts[ 1 ] == "entry" &amp;&amp; isValid( "integer", parts[ 2 ] ) ) {
		writeOutput( "Show entry #parts[ 2 ]#" );
	} else {
		writeOutput( "Show the home page" );
	}
&lt;/bx:script&gt;
</code></pre>

<h4>Names and values in the address</h4>

<p>
For an address such as /index.cfm/product/323/short, this function puts the items into the url scope in pairs. The rest of your code can then use <code>url.product</code>, as with ?product=323:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	function parseSES() {
		var parts = listToArray(cgi.path_info, "/");
		for (var i = 1; i &lt;= arrayLen(parts); i += 2) {
			url[parts[i]] = i &lt; arrayLen(parts) ? parts[i + 1] : "";
		}
	}

	parseSES();
	writeOutput("Product: #encodeForHTML(url.product ?: "none")#");
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	function parseSES() {
		var parts = cgi.path_info.listToArray( "/" );
		for ( var i = 1; i &lt;= parts.len(); i += 2 ) {
			url[ parts[ i ] ] = i &lt; parts.len() ? parts[ i + 1 ] : "";
		}
	}

	parseSES();
	writeOutput( "Product: #encodeForHTML( url.product ?: "none" )#" );
&lt;/bx:script&gt;
</code></pre>

<p>
A last item without a value, such as short, becomes an empty variable that you can use as a flag. Visitors can type anything here, so check these values like any other url variable.
</p>

<p>
Some web servers also put the name of the file in <code>cgi.path_info</code>. Remove it first with <code>reReplaceNoCase(cgi.path_info, "^.+\.cfm", "")</code>.
</p>

<h4>Words in the address</h4>

<p>
The ID finds the record. The words behind it are only there for people and search engines. Make them from the title, with everything except letters and numbers turned into a hyphen:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset title = "How do I mail the contents of a form?"&gt;
&lt;cfset slug = reReplace(lCase(title), "[^a-z0-9]+", "-", "all")&gt;
&lt;cfoutput&gt;#reReplace(slug, "^-|-$", "", "all")#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	title = "How do I mail the contents of a form?";
	slug  = title.lCase().reReplace( "[^a-z0-9]+", "-", "all" ).reReplace( "^-|-$", "", "all" );
	writeOutput( slug );
&lt;/bx:script&gt;
</code></pre>

<p>
This prints how-do-i-mail-the-contents-of-a-form.
</p>

<ul>
<li>Links to images and style sheets must start with a slash. Otherwise the browser looks for them in the wrong folder.</li>
<li>Send people from the old addresses to the new ones with a <a href="/entries/How-do-I-make-a--redirect-permanently-from-url-to-url.html">permanent redirect</a>.</li>
<li>Frameworks such as ColdBox have a router that does all of this for you.</li>
</ul>

<p>
Raymond Camden helped write the first version of this entry.
</p>
