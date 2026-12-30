---
title: How can I access/call functions in a C++ dll?
date: August 30, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Miscellaneous
permalink: entries/How-can-I-accesscall-functions-in-a-C-dll.html
entryid: 109
updated: December 30, 2026
tested: the command sample ran on Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20 with another program. The C++ code was not compiled
---

<h3>How can I access/call functions in a C++ dll?</h3>

<p>
Put a small program around the library, and start that from your code. It takes its input as arguments and prints the result. In C++ it could be:
</p>

<pre><code class="language-markup">#include &lt;cstdlib&gt;
#include &lt;iostream&gt;
#include "pricelib.h"

int main(int argc, char* argv[]) {
    if (argc &lt; 2) return 1;
    std::cout &lt;&lt; calculatePrice(std::atoi(argv[1]));
    return 0;
}
</code></pre>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfexecute name="C:\tools\price.exe" arguments="42" variable="answer" timeout="10"&gt;&lt;/cfexecute&gt;
&lt;cfoutput&gt;#encodeForHTML(trim(answer))#&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:execute name="C:\tools\price.exe" arguments="42" variable="answer" timeout="10" /&gt;
&lt;bx:output&gt;#encodeForHTML( trim( answer ) )#&lt;/bx:output&gt;
</code></pre>

<p>
This is the safest way. If the library crashes, only the small program stops. Inside the engine, it would take the whole server down.
</p>

<p>
Never build the arguments from text that a visitor sent.
</p>

<h4>If you call it very often</h4>

<p>
Starting a program each time costs time. All three engines run on Java, and Java can call a library directly:
</p>

<ul>
<li><a href="https://github.com/java-native-access/jna">Java Native Access (JNA)</a> is a free library. You describe the functions in a small Java interface, and need no C++.</li>
<li>Java 22 and newer have this built in, as the Foreign Function and Memory API.</li>
</ul>

<p>
Write a Java class that uses one of these, put it in a JAR file and create it with <code>createObject("java", "…")</code>.
</p>

<h4>COM objects</h4>

<p>
Older answers use <code>&lt;cfobject type="COM"&gt;</code>. It only works in Adobe ColdFusion on Windows, and only for a library that was made as a COM object. Adobe has deprecated it, so do not start with it now.
</p>
