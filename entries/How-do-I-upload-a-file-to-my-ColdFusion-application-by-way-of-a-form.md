---
title: How do I upload a file to my ColdFusion application by way of a form?
date: January 26, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Forms
permalink: entries/How-do-I-upload-a-file-to-my-ColdFusion-application-by-way-of-a-form.html
entryid: 43
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20, with a posted test file
---

<h3>How do I upload a file to my ColdFusion application by way of a form?</h3>

<p>
You need a form that can send files, and a page that saves what arrives. In the form, the <code>enctype</code> is what makes it work:
</p>

<pre><code class="language-markup">&lt;form action="upload.cfm" method="post" enctype="multipart/form-data"&gt;
	&lt;input type="file" name="photo" accept="image/jpeg,image/png"&gt;
	&lt;button&gt;Upload&lt;/button&gt;
&lt;/form&gt;
</code></pre>

<p>
The page that receives it moves the file to a folder of yours:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cffile action="upload" fileField="photo" destination="#uploadFolder#"
	accept="image/jpeg,image/png" nameConflict="makeUnique" result="upload"&gt;
&lt;cfoutput&gt;Saved as #encodeForHTML(upload.serverFile)#, #upload.fileSize# bytes.&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	upload = fileUpload( uploadFolder, "photo", "image/jpeg,image/png", "makeUnique" );
	writeOutput( "Saved as #encodeForHTML( upload.serverFile )#, #upload.fileSize# bytes." );
&lt;/bx:script&gt;
</code></pre>

<p>
<code>nameConflict</code> says what to do if the name is taken. <code>makeUnique</code> picks another name, and <code>upload.serverFile</code> tells you which. The original name is in <code>upload.clientFile</code>.
</p>

<p>
With <code>overwrite</code>, a second file with the same name replaces the first, as in the first version of this entry. That lets one visitor replace the file of another, so only use it if you choose the names yourself.
</p>

<p>
The sample only takes JPEG and PNG pictures. For other files, change the list in both places, for example to <code>application/pdf</code>.
</p>

<h4>Keep it safe</h4>

<p>
An upload form is a favorite way to break into a site, because a script saved in the web root can be run from the browser.
</p>

<ul>
<li>Save files outside the web root, and <a href="/entries/How-can-I-use-ColdFusion-to-serve-files-that-exist-outside-of-the-web-root.html">send them through a page of your own</a>.</li>
<li>Always set <code>accept</code>, and check the extension against a short list of the ones you allow.</li>
<li>Give the file a new name, for example from <code>createUUID()</code>, and keep the original name in the database.</li>
<li><a href="/entries/How-can-I-limit-the-size-of-a-file-when-uploading-with-cffile.html">Limit the size</a>.</li>
</ul>

<p>
For several files in one field, add <code>multiple</code> to the input and use the action <code>uploadAll</code>, or the function <code>fileUploadAll()</code>.
</p>
