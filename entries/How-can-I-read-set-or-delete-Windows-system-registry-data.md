---
title: How can I read, set, or delete Windows system registry data?
date: February 2, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-can-I-read-set-or-delete-Windows-system-registry-data.html
entryid: 52
updated: December 30, 2026
tested: no. The samples need a Windows server and were checked against documentation only
---

<h3>How can I read, set, or delete Windows system registry data?</h3>

<p>
Try not to. Settings for a web application belong in its own configuration file or in environment variables, which also work on Linux and in containers. If you do need the registry, for example to read a value that another Windows program wrote, there are two ways.
</p>

<h4>Using the registry tag</h4>

<p>
On Windows, <code>&lt;cfregistry&gt;</code> can read, set and delete values:
</p>

<pre><code class="language-markup">&lt;cfregistry action="get"
	branch="HKEY_LOCAL_MACHINE\SOFTWARE\MyCompany\MyApp"
	entry="InstallPath" type="string" variable="installPath"&gt;

&lt;cfregistry action="set"
	branch="HKEY_LOCAL_MACHINE\SOFTWARE\MyCompany\MyApp"
	entry="LastRun" type="string" value="2026-03-05"&gt;

&lt;cfregistry action="delete"
	branch="HKEY_LOCAL_MACHINE\SOFTWARE\MyCompany\MyApp"
	entry="LastRun"&gt;
</code></pre>

<p>
To read everything under a branch, use <code>getAll</code>. It returns a query with the columns entry, type and value:
</p>

<pre><code class="language-markup">&lt;cfregistry action="getAll"
	branch="HKEY_LOCAL_MACHINE\SOFTWARE\MyCompany\MyApp"
	name="entries" type="any" sort="entry asc"&gt;
&lt;cfoutput query="entries"&gt;
	#encodeForHTML(entries.entry)# (#entries.type#): #encodeForHTML(entries.value)#&lt;br&gt;
&lt;/cfoutput&gt;
</code></pre>

<p>
The type can be <code>string</code>, <code>dWord</code> or <code>key</code>. A key is a branch, like a folder. This creates one:
</p>

<pre><code class="language-markup">&lt;cfregistry action="set"
	branch="HKEY_LOCAL_MACHINE\SOFTWARE\MyCompany\MyApp"
	entry="Reports" type="key"&gt;
</code></pre>

<h4>Using the Windows reg command</h4>

<p>
This works from any engine, because it only runs a program that comes with Windows. In BoxLang:
</p>

<pre><code class="language-markup">&lt;bx:script&gt;
	bx:execute
		name="reg"
		arguments='query "HKLM\SOFTWARE\MyCompany\MyApp" /v InstallPath'
		variable="output"
		timeout="10";
	writeOutput( encodeForHTML( output ) );
&lt;/bx:script&gt;
</code></pre>

<p>
To read a whole branch, leave out /v and its name, and add /s to include the branches below it.
</p>

<p>
The output is text, so you have to pick the value out of it.
</p>

<p>
A wrong change to the registry can stop Windows from starting. Never build the branch or the command from text that a visitor sends, and run the server under an account that can only write to the keys it needs.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> <code>&lt;cfregistry&gt;</code> is only available on Windows, and an administrator can switch it off in a sandbox.</li>
<li><b>BoxLang:</b> there is no registry component in a standard install.</li>
</ul>
