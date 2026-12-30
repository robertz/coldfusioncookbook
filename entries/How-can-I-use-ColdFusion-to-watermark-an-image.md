---
title: How can I use ColdFusion to watermark an image?
date: December 7, 2007
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Images
permalink: entries/How-can-I-use-ColdFusion-to-watermark-an-image.html
entryid: 135
updated: December 30, 2026
tested: Lucee 6.2, and BoxLang 1.20 with the bx-image module. Adobe ColdFusion was checked against documentation only, because its image package was not installed
---

<h3>How can I use ColdFusion to watermark an image?</h3>

<p>
Read both images and draw the watermark on top with <code>imagePaste()</code>. This puts it in the bottom right corner:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset photo = imageRead(expandPath("photo.jpg"))&gt;
&lt;cfset logo = imageRead(expandPath("logo.png"))&gt;

&lt;cfset leftEdge = imageGetWidth(photo) - imageGetWidth(logo) - 10&gt;
&lt;cfset topEdge = imageGetHeight(photo) - imageGetHeight(logo) - 10&gt;

&lt;cfset imagePaste(photo, logo, leftEdge, topEdge)&gt;
&lt;cfset imageWrite(photo, expandPath("marked.jpg"))&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	photo = imageRead( expandPath( "photo.jpg" ) );
	logo  = imageRead( expandPath( "logo.png" ) );

	leftEdge = imageGetWidth( photo ) - imageGetWidth( logo ) - 10;
	topEdge  = imageGetHeight( photo ) - imageGetHeight( logo ) - 10;

	imagePaste( photo, logo, leftEdge, topEdge );
	imageWrite( photo, expandPath( "marked.jpg" ) );
&lt;/bx:script&gt;
</code></pre>

<p>
Use a PNG with a transparent background for the watermark, so that the photo shows through around it.
</p>

<p>
To make the whole watermark see-through, use <code>imageOverlay()</code>. It takes a rule and a transparency as well.
</p>

<p>
Mark each picture once and save the result. Doing it again for every visitor is slow. Keep the original somewhere people cannot reach it.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> needs the image package (<code>cfpm install image</code>).</li>
<li><b>BoxLang:</b> needs the bx-image module.</li>
</ul>
