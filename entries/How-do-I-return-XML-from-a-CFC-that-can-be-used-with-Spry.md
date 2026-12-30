---
title: How do I return XML from a CFC that can be used with Spry?
date: March 5, 2007
author: Steve Milburn
authorwebsite: 
categories:
- XML
permalink: entries/How-do-I-return-XML-from-a-CFC-that-can-be-used-with-Spry.html
entryid: 129
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I return XML from a CFC that can be used with Spry?</h3>

<p>
Spry was a JavaScript library by Adobe that ended in 2012. Use the <code>fetch()</code> function of the browser instead, and send JSON, which is easier to work with than XML. This is Teams.cfc, or Teams.bx in BoxLang:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	remote array function list() returnFormat="json" {
		return [
			{ "team": "Boston", "mascot": "Red Sox" },
			{ "team": "Toronto", "mascot": "Blue Jays" }
		];
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	remote array function list() returnFormat="json" {
		return [
			{ "team": "Boston", "mascot": "Red Sox" },
			{ "team": "Toronto", "mascot": "Blue Jays" }
		];
	}
}
</code></pre>

<p>
In the page:
</p>

<pre><code class="language-javascript">const response = await fetch("/Teams.cfc?method=list");
const teams = await response.json();
teams.forEach((item) =&gt; console.log(item.team, item.mascot));
</code></pre>

<p>
<code>remote</code> makes the method available from the browser. Anyone can call it, so check who is asking if the data is not public.
</p>

<h4>If you need XML</h4>

<p>
Some other program may still want it. Set the content type and return a string in the plain format, so that the engine does not wrap it in something else:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">component {
	remote string function listXML() returnFormat="plain" output="false" {
		var teams = queryNew("team,mascot", "varchar,varchar", [
			["Boston", "Red Sox"],
			["Toronto", "Blue Jays"]
		]);
		var result = "&lt;baseball&gt;";
		cfheader(name = "Content-Type", value = "application/xml; charset=utf-8");
		for (var row in teams) {
			result &amp;= "&lt;teams&gt;&lt;team&gt;#encodeForXML(row.team)#&lt;/team&gt;";
			result &amp;= "&lt;mascot&gt;#encodeForXML(row.mascot)#&lt;/mascot&gt;&lt;/teams&gt;";
		}
		return result &amp; "&lt;/baseball&gt;";
	}
}
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">class {
	remote string function listXML() returnFormat="plain" output="false" {
		var teams = queryNew( "team,mascot", "varchar,varchar", [
			[ "Boston", "Red Sox" ],
			[ "Toronto", "Blue Jays" ]
		] );
		var result = "&lt;baseball&gt;";
		bx:content type="application/xml; charset=utf-8";
		for ( var row in teams ) {
			result &amp;= "&lt;teams&gt;&lt;team&gt;#xmlFormat( row.team )#&lt;/team&gt;";
			result &amp;= "&lt;mascot&gt;#xmlFormat( row.mascot )#&lt;/mascot&gt;&lt;/teams&gt;";
		}
		return result &amp; "&lt;/baseball&gt;";
	}
}
</code></pre>

<p>
The result has the same structure as in the first version of this entry, so older code that reads it still works. In real code, the query comes from your database.
</p>

<p>
Encode every value, as here. A name with an ampersand would otherwise make the XML invalid.
</p>
