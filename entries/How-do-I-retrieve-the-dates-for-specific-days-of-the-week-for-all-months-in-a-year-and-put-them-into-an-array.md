---
title: How do I retrieve the dates for specific days of the week for all months in a year, and put them into an array?
date: September 29, 2006
author: Raymond Camden
authorwebsite: http://www.raymondcamden.com
categories:
- Dates/Times
permalink: entries/How-do-I-retrieve-the-dates-for-specific-days-of-the-week-for-all-months-in-a-year-and-put-them-into-an-array.html
entryid: 113
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I retrieve the dates for specific days of the week for all months in a year, and put them into an array?</h3>

<p>
Step through the year one day at a time and keep the dates that fall on the days you want. Days of the week are numbered from 1 for Sunday to 7 for Saturday. This function takes a list of day numbers and a year:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfscript&gt;
	function getDatesForDays(required string days, numeric forYear = year(now())) {
		var result = [];
		var current = createDate(arguments.forYear, 1, 1);
		while (year(current) == arguments.forYear) {
			if (listFind(arguments.days, dayOfWeek(current))) {
				arrayAppend(result, current);
			}
			current = dateAdd("d", 1, current);
		}
		return result;
	}

	dates = getDatesForDays("1,3", 2026);
	writeOutput("#arrayLen(dates)# dates, starting with #dateFormat(dates[1], "yyyy-mm-dd")#");
&lt;/cfscript&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:script&gt;
	function getDatesForDays( required string days, numeric forYear = year( now() ) ) {
		var result  = [];
		var current = createDate( arguments.forYear, 1, 1 );
		while ( year( current ) == arguments.forYear ) {
			if ( arguments.days.listFind( dayOfWeek( current ) ) ) {
				result.append( current );
			}
			current = dateAdd( "d", 1, current );
		}
		return result;
	}

	dates = getDatesForDays( "1,3", 2026 );
	writeOutput( "#dates.len()# dates, starting with #dateFormat( dates[ 1 ], "yyyy-MM-dd" )#" );
&lt;/bx:script&gt;
</code></pre>

<p>
Here the days are Sunday and Tuesday. Both print 104 dates, starting with 2026-01-04.
</p>
