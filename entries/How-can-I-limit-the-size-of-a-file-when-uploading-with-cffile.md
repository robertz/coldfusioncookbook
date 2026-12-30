---
title: How can I limit the size of a file when uploading with cffile?
date: January 30, 2006
author: Stan Winchester
authorwebsite: http://www.aftershockweb.com/
categories:
- File and Directory Access
permalink: entries/How-can-I-limit-the-size-of-a-file-when-uploading-with-cffile.html
entryid: 46
updated: December 30, 2026
tested: the size check ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. The application settings were checked against documentation only
---

<h3>How can I limit the size of a file when uploading with cffile?</h3>

<p>
Check the size of the request before you save the file. <code>cgi.content_length</code> holds the size of everything that was posted, in bytes:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset maxBytes = 2 * 1024 * 1024&gt;
&lt;cfif val(cgi.content_length) gt maxBytes&gt;
	Please choose a file smaller than 2 MB.
&lt;cfelse&gt;
	&lt;cffile action="upload" fileField="photo" destination="#uploadFolder#"
		nameConflict="makeUnique" accept="image/jpeg,image/png" result="upload"&gt;
	Thank you.
&lt;/cfif&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	maxBytes = 2 * 1024 * 1024;
	if ( val( cgi.content_length ) &gt; maxBytes ) {
		writeOutput( "Please choose a file smaller than 2 MB." );
	} else {
		upload = fileUpload( uploadFolder, "photo", "image/jpeg,image/png", "makeUnique" );
		writeOutput( "Thank you." );
	}
&lt;/bx:script&gt;
</code></pre>

<p>
With <code>makeUnique</code>, a second file with the same name gets a new name. Use <code>overwrite</code> if it should replace the first one, as in earlier versions of this entry. To allow GIF files too, add <code>image/gif</code> to the list.
</p>

<p>
By the time your page runs, the server has already received the whole file and put it in a temporary folder. This check keeps a large file out of your application, but it does not save the bandwidth.
</p>

<p>
To stop large requests earlier, set a limit in the web server as well: <code>maxAllowedContentLength</code> in IIS, <code>client_max_body_size</code> in nginx or <code>LimitRequestBody</code> in Apache.
</p>

<p>
You can also check in the browser with a few lines of JavaScript, which saves people from waiting for an upload that will fail. Treat that as a convenience only, because it is easy to get around.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> the administrator has a limit for the whole server, called "Maximum size of post data".</li>
</ul>
