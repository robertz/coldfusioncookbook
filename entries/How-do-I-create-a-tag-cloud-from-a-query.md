---
title: How do I create a tag cloud from a query?
date: November 21, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Display and Layout
permalink: entries/How-do-I-create-a-tag-cloud-from-a-query.html
entryid: 119
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I create a tag cloud from a query?</h3>

<p>
Work out where each count lies between the lowest and the highest, and turn that into a font size:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset tags = queryNew("tag,total", "varchar,integer", [
	["ColdFusion", 100], ["Lucee", 75], ["BoxLang", 60], ["CSS", 25], ["Photoshop", 5]
])&gt;
&lt;cfset totals = listToArray(valueList(tags.total))&gt;
&lt;cfset lowest = arrayMin(totals)&gt;
&lt;cfset spread = max(arrayMax(totals) - lowest, 1)&gt;

&lt;cfoutput query="tags"&gt;
	&lt;cfset fontSize = 0.8 + 1.2 * (tags.total - lowest) / spread&gt;
	&lt;a href="/tags.cfm?tag=#encodeForURL(tags.tag)#"
		style="font-size: #numberFormat(fontSize, "0.00")#rem"&gt;#encodeForHTML(tags.tag)#&lt;/a&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	tags = queryNew( "tag,total", "varchar,integer", [
		[ "ColdFusion", 100 ], [ "Lucee", 75 ], [ "BoxLang", 60 ], [ "CSS", 25 ], [ "Photoshop", 5 ]
	] );
	totals = queryColumnData( tags, "total" );
	lowest = totals.min();
	spread = max( totals.max() - lowest, 1 );
&lt;/bx:script&gt;

&lt;bx:output query="tags"&gt;
	&lt;bx:set fontSize = 0.8 + 1.2 * ( tags.total - lowest ) / spread&gt;
	&lt;a href="/tags.bxm?tag=#urlEncodedFormat( tags.tag )#"
		style="font-size: #numberFormat( fontSize, "0.00" )#rem"&gt;#encodeForHTML( tags.tag )#&lt;/a&gt;
&lt;/bx:output&gt;
</code></pre>

<p>
The smallest tag gets 0.8 times the normal size and the largest gets 2 times. Change the two numbers to make the difference larger or smaller.
</p>

<p>
The <code>max(…, 1)</code> prevents a division by zero when all tags have the same count.
</p>

<h4>With CSS classes</h4>

<p>
The first version of this entry had five fixed sizes, each with its own class. That is useful if you also want a color for each step. Work out a level from 1 to 5:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput query="tags"&gt;
	&lt;cfset level = 1 + int(4 * (tags.total - lowest) / spread)&gt;
	&lt;span class="tag-#level#"&gt;#encodeForHTML(lCase(tags.tag))#&lt;/span&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output query="tags"&gt;
	&lt;bx:set level = 1 + int( 4 * ( tags.total - lowest ) / spread )&gt;
	&lt;span class="tag-#level#"&gt;#encodeForHTML( lCase( tags.tag ) )#&lt;/span&gt;
&lt;/bx:output&gt;
</code></pre>

<p>
Then give the classes from <code>.tag-1</code> to <code>.tag-5</code> a size and a color in your style sheet. <code>lCase()</code> shows the tags in lower case.
</p>

<h4>Good to know</h4>

<p>
If one tag is far more popular than the rest, all the others end up small. Use <code>log(tags.total)</code> in place of the totals to even that out.
</p>

<p>
Sort the query by name. People look for a word in a cloud, and an order they know helps. Thanks to Steven Erat for the idea behind the first version of this entry.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>BoxLang:</b> the sample uses <code>urlEncodedFormat()</code>, because <code>encodeForURL()</code> needs the bx-esapi module.</li>
</ul>
