---
title: How do I create a vCard/ vCalender link and have it download to MS Outlook?
date: June 2, 2006
author: Jeremy Petersen
authorwebsite: http://www.petersenfam.com/jeremy/
categories:
- Miscellaneous
permalink: entries/How-do-I-create-a-vCard-vCalender-link-and-have-it-download-to-MS-Outlook.html
entryid: 95
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20. The files were not opened in Outlook
---

<h3>How do I create a vCard/ vCalender link and have it download to MS Outlook?</h3>

<p>
Make a page that sends the text of the card with the right content type. A vCard holds a contact, and its file name ends in .vcf:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfset lines = [
	"BEGIN:VCARD",
	"VERSION:3.0",
	"N:Lee;Ann",
	"FN:Ann Lee",
	"ORG:Example Company",
	"TEL;TYPE=WORK:+1 555 0100",
	"EMAIL:ann@example.com",
	"END:VCARD"
]&gt;
&lt;cfheader name="Content-Disposition" value="attachment; filename=""ann-lee.vcf"""&gt;
&lt;cfcontent type="text/vcard; charset=utf-8" reset="true"&gt;&lt;cfoutput&gt;#arrayToList(lines, chr(13) &amp; chr(10))#&lt;/cfoutput&gt;&lt;cfabort&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	lines = [
		"BEGIN:VCARD",
		"VERSION:3.0",
		"N:Lee;Ann",
		"FN:Ann Lee",
		"ORG:Example Company",
		"TEL;TYPE=WORK:+1 555 0100",
		"EMAIL:ann@example.com",
		"END:VCARD"
	];
	bx:header name="Content-Disposition" value='attachment; filename="ann-lee.vcf"';
	bx:content type="text/vcard; charset=utf-8" reset="true";
	writeOutput( lines.toList( char( 13 ) &amp; char( 10 ) ) );
	abort;
&lt;/bx:script&gt;
</code></pre>

<p>
Then link to that page:
</p>

<pre><code class="language-markup">&lt;a href="contact.cfm?id=5"&gt;Add Ann to your contacts&lt;/a&gt;
</code></pre>

<p>
These lines add a birthday, a web site, a mobile number and a postal address. The empty places at the start of the address are for a post office box and extra details:
</p>

<pre><code class="language-markup">BDAY:1985-02-06
URL:https://www.example.com
TEL;TYPE=CELL:+1 555 0101
ADR;TYPE=WORK:;;12 Main Street;Springfield;IL;62701;USA
</code></pre>

<p>
One file can hold several cards, each with its own BEGIN and END line. Some programs only read the first one.
</p>

<h4>An appointment</h4>

<p>
The old vCalendar format was replaced by iCalendar. Outlook, Google Calendar and Apple Calendar all read it. Send these lines in the same way, with the type text/calendar and a file name that ends in .ics:
</p>

<pre><code class="language-markup">BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Example Company//Website//EN
BEGIN:VEVENT
UID:meeting-1042@example.com
DTSTAMP:20260301T090000Z
DTSTART:20260315T140000Z
DTEND:20260315T150000Z
SUMMARY:Project meeting
LOCATION:Room 4
END:VEVENT
END:VCALENDAR
</code></pre>

<p>
The times are in UTC, which is what the Z at the end means. The <code>UID</code> must be different for every appointment, and stay the same if you send a change.
</p>

<p>
In both formats, put a backslash before a comma, a semicolon or a backslash in your own text, and write a line break as \n. The lines must end with a carriage return and a line feed, as in the sample.
</p>
