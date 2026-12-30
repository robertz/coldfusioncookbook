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
	writeDump(dates);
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
	writeDump( dates );
&lt;/bx:script&gt;
</code></pre>

<p>
Here the days are Sunday and Tuesday. Both show an array of 104 dates, from January 4 to December 29, 2026. Leave out the year to get the dates of the current year.
</p>

<h4>Why the code changed</h4>

<p>
Earlier versions of this entry had a function called <code>getEveryDOW()</code>, which went through the year week by week. It could include dates from the year before or after. For Sundays and Tuesdays in 2026 it returned 106 dates, because it started with December 28 and 30, 2025. In some years it also left out December 31. If you still use it, replace it with the function above.
</p>
