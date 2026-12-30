---
title: How do I monitor a file directory for added/deleted/ changed files?
date: July 21, 2008
author: Stefan le Roux
authorwebsite: http://www.coldfury.us
categories:
- File and Directory Access
permalink: entries/How-do-I-monitor-a-file-directory-for-addeddeleted-changed-files.html
entryid: 150
updated: December 30, 2026
tested: the comparison sample ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. The settings of the DirectoryWatcher were compared with the files that come with Adobe ColdFusion 2023, but it did not start on our test server. The other watchers were checked against documentation only
---

<h3>How do I monitor a file directory for added/deleted/ changed files?</h3>

<p>
A simple way that works on every engine is a scheduled task that compares the directory with what it saw last time. This sample looks in the subfolders as well, and keeps the last listing in the application scope:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	current = {};
	files = directoryList(expandPath("/uploads"), true, "query");
	for (item in files) {
		if (item.type == "File") {
			current[item.directory &amp; "/" &amp; item.name] = "#item.size# #item.dateLastModified#";
		}
	}

	previous = application.lastSeen ?: current;
	for (name in current) {
		if (!structKeyExists(previous, name)) {
			writeOutput("Added: #name#&lt;br&gt;");
		} else if (previous[name] != current[name]) {
			writeOutput("Changed: #name#&lt;br&gt;");
		}
	}
	for (name in previous) {
		if (!structKeyExists(current, name)) {
			writeOutput("Deleted: #name#&lt;br&gt;");
		}
	}
	application.lastSeen = current;
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	current = {};
	directoryList( expandPath( "/uploads" ), true, "query" ).each( ( item ) =&gt; {
		if ( item.type == "File" ) {
			current[ item.directory &amp; "/" &amp; item.name ] = "#item.size# #item.dateLastModified#";
		}
	} );

	previous = application.lastSeen ?: current;
	current.each( ( name, details ) =&gt; {
		if ( !previous.keyExists( name ) ) {
			writeOutput( "Added: #name#&lt;br&gt;" );
		} else if ( previous[ name ] != details ) {
			writeOutput( "Changed: #name#&lt;br&gt;" );
		}
	} );
	previous.each( ( name ) =&gt; {
		if ( !current.keyExists( name ) ) {
			writeOutput( "Deleted: #name#&lt;br&gt;" );
		}
	} );
	application.lastSeen = current;
&lt;/bx:script&gt;
</code></pre>

<p>
Run the page every minute or so with a scheduled task. The application scope is empty again after a restart, so store the listing in a database or a file if you must not miss anything.
</p>

<p>
A file that is still being copied shows up before it is complete. Wait until its size is the same on two runs before you use it.
</p>

<h4>With the DirectoryWatcher of Adobe ColdFusion</h4>

<p>
Adobe ColdFusion has an event gateway that checks a directory for you and calls a component when something changes. Install its package first with <code>cfpm install eventgateways</code>.
</p>

<p>
1. Write the component, for example watcher.cfc:
</p>

<pre><code class="language-markup">component {
	function onAdd(required struct event) {
		writeLog(text = "Added: #arguments.event.data.filename#", file = "watcher");
	}
	function onChange(required struct event) {
		writeLog(text = "Changed: #arguments.event.data.filename#", file = "watcher");
	}
	function onDelete(required struct event) {
		writeLog(text = "Deleted: #arguments.event.data.filename#", file = "watcher");
	}
}
</code></pre>

<p>
2. Write the settings, for example watcher.cfg. The interval is in milliseconds. On Windows, use forward slashes in the path:
</p>

<pre><code class="language-markup">directory=C:/uploads
recurse=yes
interval=10000
extensions=*
addFunction=onAdd
changeFunction=onChange
deleteFunction=onDelete
</code></pre>

<p>
3. In the administrator, turn on the event gateway services under Event Gateways. 4. Under Gateway Instances, add an instance of the type DirectoryWatcher, with the paths of both files and the startup mode Automatic. Then start it.
</p>

<p>
If nothing happens, look in eventgateway.log.
</p>

<h4>Engine notes</h4>

<ul>
<li><b>Lucee:</b> has a directory watcher event gateway too, set up in its administrator.</li>
<li><b>BoxLang:</b> can use the <a href="https://docs.oracle.com/javase/tutorial/essential/io/notification.html">Java WatchService</a>, which gets changes from the operating system.</li>
</ul>
