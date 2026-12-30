---
title: How do I prevent a file from becoming corrupt due to simultaneous access?
date: January 31, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- File and Directory Access
permalink: entries/How-do-I-prevent-a-file-from-becoming-corrupt-due-to-simultaneous-access.html
entryid: 47
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I prevent a file from becoming corrupt due to simultaneous access?</h3>

<p>
Put every piece of code that uses the file inside a lock with the same name. Only one request at a time can hold an exclusive lock, and the others wait for it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cflock name="visitorCountFile" type="exclusive" timeout="10"&gt;
	&lt;cfset countFile = expandPath("count.txt")&gt;
	&lt;cfset visits = fileExists(countFile) ? val(fileRead(countFile)) + 1 : 1&gt;
	&lt;cfset fileWrite(countFile, visits)&gt;
&lt;/cflock&gt;
&lt;cfoutput&gt;#visits#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	lock name="visitorCountFile" type="exclusive" timeout="10" {
		countFile = expandPath( "count.txt" );
		visits    = fileExists( countFile ) ? val( fileRead( countFile ) ) + 1 : 1;
		fileWrite( countFile, visits );
	}
	writeOutput( visits );
&lt;/bx:script&gt;
</code></pre>

<p>
Keep the reading and the writing in one lock, as here. With two separate locks, another request could change the file in between.
</p>

<p>
Give each file its own lock name, so that work on one file does not hold up another.
</p>

<p>
The timeout is the number of seconds to wait for the lock. After that you get an error. Do as little as possible inside the lock, so that nobody waits long.
</p>

<p>
If some code only reads the file, give that lock the type <code>readonly</code>. Several readers can then work at once, but not while somebody is writing.
</p>

<p>
A lock only works inside one server. With several servers, or if another program uses the file too, keep the data in a database instead.
</p>
