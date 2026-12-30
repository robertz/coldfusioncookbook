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
tested: the comparison sample ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. The watchers were checked against documentation only
---

<h3>How do I monitor a file directory for added/deleted/ changed files?</h3>

<p>
A simple way that works on every engine is a scheduled task that compares the directory with what it saw last time. This sample keeps the last listing in the application scope:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	current = {};
	files = directoryList(expandPath("/fx"), false, "query");
	for (item in files) {
		current[item.name] = "#item.size# #item.dateLastModified#";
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
	directoryList( expandPath( "/fx" ), false, "query" ).each( ( item ) =&gt; {
		current[ item.name ] = "#item.size# #item.dateLastModified#";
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

<h4>Engine notes</h4>

<ul>
<li><b>Adobe ColdFusion:</b> the DirectoryWatcher event gateway does this for you, and calls the <code>onAdd()</code>, <code>onChange()</code> and <code>onDelete()</code> methods of a component. Set it up in the administrator under Event Gateways. It needs the eventgateways package.</li>
<li><b>Lucee:</b> has a directory watcher event gateway too, set up in its administrator.</li>
<li><b>BoxLang:</b> can use the <a href="https://docs.oracle.com/javase/tutorial/essential/io/notification.html">Java WatchService</a>, which gets changes from the operating system.</li>
</ul>
