---
title: How do I output a query result set grouped by a specific field?
date: June 13, 2006
author: Ben Wakeman
authorwebsite: http://www.d-p.com
categories:
- Display and Layout
permalink: entries/How-do-I-output-a-query-result-set-grouped-by-a-specific-field.html
entryid: 100
updated: December 30, 2026
tested: Adobe ColdFusion 2023, Lucee 6.2 and BoxLang 1.20
---

<h3>How do I output a query result set grouped by a specific field?</h3>

<p>
Sort the query by the field, and name that field in the <code>group</code> attribute of the output tag. The outer tag runs once for each group, and the inner one for every row in it:
</p>

<h4>CFML (Adobe ColdFusion and Lucee)</h4>

<pre><code class="language-markup">&lt;cfoutput query="employees" group="department"&gt;
	&lt;h2&gt;#encodeForHTML(employees.department)#&lt;/h2&gt;
	&lt;cfoutput&gt;
		#encodeForHTML(employees.firstName)# #encodeForHTML(employees.lastName)#&lt;br&gt;
	&lt;/cfoutput&gt;
&lt;/cfoutput&gt;
</code></pre>

<h4>BoxLang</h4>

<pre><code class="language-markup">&lt;bx:output query="employees" group="department"&gt;
	&lt;h2&gt;#encodeForHTML( employees.department )#&lt;/h2&gt;
	&lt;bx:output&gt;
		#encodeForHTML( employees.firstName )# #encodeForHTML( employees.lastName )#&lt;br&gt;
	&lt;/bx:output&gt;
&lt;/bx:output&gt;
</code></pre>

<p>
The query for this could be:
</p>

<pre><code class="language-markup">SELECT d.department, e.firstName, e.lastName
FROM employees e
INNER JOIN departments d ON d.departmentID = e.departmentID
ORDER BY d.department, e.lastName
</code></pre>

<p>
The result has a heading for each department with its people below:
</p>

<pre><code class="language-markup">&lt;h2&gt;Development&lt;/h2&gt;
Eric Jones&lt;br&gt;
Darin Kohles&lt;br&gt;
&lt;h2&gt;Sales&lt;/h2&gt;
Beth Cooper&lt;br&gt;
</code></pre>

<p>
The ORDER BY is not optional. The tag starts a new group whenever the value changes, so an unsorted query gives you the same heading several times.
</p>

<p>
You can go deeper by adding another output tag with a <code>group</code> of its own between the two. Sort by that field as well.
</p>
