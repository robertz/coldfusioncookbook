---
title: How do I get a random image from a directory?
date: July 10, 2008
author: John Whish
authorwebsite: http://www.aliaspooryorik.com/blog/
categories:
- Images
permalink: entries/How-do-I-get-a-random-image-from-a-directory.html
entryid: 145
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I get a random image from a directory?</h3>

<p>
List the images and pick a random position in the list:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset images = directoryList(expandPath("gallery"), false, "name", "*.jpg|*.gif|*.png|*.webp")&gt;
&lt;cfif arrayLen(images)&gt;
	&lt;cfset picture = images[randRange(1, arrayLen(images))]&gt;
	&lt;cfoutput&gt;&lt;img src="gallery/#encodeForHTML(picture)#" alt=""&gt;&lt;/cfoutput&gt;
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	images = directoryList( expandPath( "gallery" ), false, "name", "*.jpg|*.gif|*.png|*.webp" );
	if ( images.len() ) {
		picture = images[ randRange( 1, images.len() ) ];
		writeOutput( '&lt;img src="gallery/#encodeForHTML( picture )#" alt=""&gt;' );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
Add other extensions to the list if you use them, such as <code>*.jpeg</code>. Files with an extension that is not in the list are never picked.
</p>

<p>
The check for an empty list matters. Without it, <code>randRange()</code> could ask for an image that does not exist.
</p>

<p>
The empty <code>alt</code> text is right for a picture that is only decoration. If it says something, describe it.
</p>

<p>
On a busy site, keep the list in the application scope instead of reading the directory for every visitor.
</p>
