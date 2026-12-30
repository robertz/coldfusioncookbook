---
title: How can I use ColdFusion to crop an image?
date: December 10, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Images
permalink: entries/How-can-I-use-ColdFusion-to-crop-an-image.html
entryid: 136
updated: December 30, 2026
tested: Lucee 6.2, and BoxLang 1.20 with the bx-image module. Adobe ColdFusion was checked against documentation only, because its image package was not installed
---

<h3>How can I use ColdFusion to crop an image?</h3>

<p>
Read the image, crop it with <code>imageCrop()</code> and write the result to a new file. The four numbers are the left edge, the top edge, the width and the height, in pixels:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset photo = imageRead(expandPath("photo.jpg"))&gt;
&lt;cfset imageCrop(photo, 10, 10, 50, 50)&gt;
&lt;cfset imageWrite(photo, expandPath("cropped.jpg"))&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	photo = imageRead( expandPath( "photo.jpg" ) );
	imageCrop( photo, 10, 10, 50, 50 );
	imageWrite( photo, expandPath( "cropped.jpg" ) );
&lt;/bx:script&gt;
</code></pre>

<p>
<code>imageCrop()</code> changes the image you give it and does not return a new one. Write it to another file, so that you keep the original.
</p>

<p>
The part you ask for must fit inside the picture. Check the size first with <code>imageGetWidth()</code> and <code>imageGetHeight()</code>.
</p>

<p>
To make a picture smaller without cutting anything off, use <code>imageScaleToFit()</code>.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the image package (<code>cfpm install image</code>).</li>
<li><b>BoxLang:</b> needs the bx-image module.</li>
</ul>
