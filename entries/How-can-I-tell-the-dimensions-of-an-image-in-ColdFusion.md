---
title: How can I tell the dimensions of an image in ColdFusion?
date: December 26, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Miscellaneous
permalink: entries/How-can-I-tell-the-dimensions-of-an-image-in-ColdFusion.html
entryid: 123
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, with the image add-ons of Adobe ColdFusion and BoxLang
---

<h3>How can I tell the dimensions of an image in ColdFusion?</h3>

<p>
Read the image and ask for its width and height:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset photo = imageRead(expandPath("photo.jpg"))&gt;
&lt;cfoutput&gt;#imageGetWidth(photo)# x #imageGetHeight(photo)# pixels&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	photo = imageRead( expandPath( "photo.jpg" ) );
	writeOutput( "#imageGetWidth( photo )# x #imageGetHeight( photo )# pixels" );
&lt;/bx:script&gt;
</code></pre>

<p>
<code>imageInfo(photo)</code> returns a structure with both numbers and details about the colors.
</p>

<p>
The first version of this entry used ImageCFC, a separate component, because ColdFusion had no image functions at that time. You do not need it any more.
</p>

<p>
If the file comes from a visitor, check first that it is an image. <code>isImageFile()</code> returns false for anything else, and <code>imageRead()</code> would give an error:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput&gt;#isImageFile(expandPath("photo.jpg"))#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output&gt;#isImageFile( expandPath( "photo.jpg" ) )#&lt;/bx:output&gt;
</code></pre>

<p>
Reading a large picture takes time and memory. Do it once, when the picture is uploaded, and store the width and height in your database.
</p>

<p>
Photos from a phone can be stored on their side, with a note that says how to turn them. The width and height are then the other way round.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the image package (<code>cfpm install image</code>).</li>
<li><b>BoxLang:</b> needs the bx-image module.</li>
</ul>
