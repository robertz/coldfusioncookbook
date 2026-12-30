---
title: How do I reset the ColdFusion Administrator password?
date: March 2, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Security
permalink: entries/How-do-I-reset-the-ColdFusion-Administrator-password.html
entryid: 68
updated: December 30, 2026
tested: no. The steps were checked against documentation only, because they change the settings of a server
---

<h3>How do I reset the ColdFusion Administrator password?</h3>

<p>
You need access to the files of the server. The way to do it depends on the engine.
</p>

<h4>Adobe ColdFusion</h4>

<p>
Use the script that comes with it. Open a command line as an administrator, go to the cfusion/bin folder and run:
</p>

<pre><code class="language-markup">passwordreset.bat
</code></pre>

<p>
On Linux or macOS it is called passwordreset.sh. It asks for the new password. Restart ColdFusion afterwards.
</p>

<p>
Older instructions, such as the first version of this entry, tell you to set <code>admin.security.enabled</code> to false in neo-security.xml. Do not do that. Until you set a new password, anyone who can reach the administrator can use it without one.
</p>

<p>
If you have several instances, each one has its own bin folder and its own password.
</p>

<h4>Lucee</h4>

<p>
Create a file called password.txt with only the new password in it, and put it in the context folder of the server configuration, which is lucee-server/context. Restart Lucee. It takes over the password and deletes the file.
</p>

<p>
In a container you can set the first password with the environment variable <code>LUCEE_ADMIN_PASSWORD</code>. Lucee only uses it while no password is set, so it does not replace one that you forgot.
</p>

<h4>BoxLang</h4>

<p>
The free version has no administrator with a password. Its settings are in a file, config/boxlang.json in the BoxLang home folder. Anyone who can change that file controls the server, so protect it.
</p>

<h4>Afterwards</h4>

<p>
Make sure that the administrator cannot be reached from the internet. Block its path in the web server, /CFIDE/administrator for Adobe ColdFusion and /lucee/admin for Lucee, or allow only your own network.
</p>
