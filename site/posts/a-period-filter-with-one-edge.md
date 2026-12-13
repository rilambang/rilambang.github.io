---
title: A period filter with one edge
tag: Tooling
summary: Changing the date range on a dashboard I built barely moved its numbers, while the spreadsheet it replaced showed a handful of rows for the same month. Both were right. Every period number was a snapshot at the end date, and the page never said which question it was answering.
---
A few weeks ago I wrote about building [an ops dashboard in half a day](half-a-day-to-build-a-week-to-listen.html) and spending the rest of the week listening. This is one of the things I heard afterwards, and it's the kind of bug I'd like to catch sooner next time, because nothing about it looked broken.

One person's numbers for a month didn't match the spreadsheet the product owner filters. The dashboard showed a large total. The sheet, filtered to that month, showed a handful of rows. And switching the dashboard to the previous month barely moved the total.

My first instinct was to look for a bug in the import. There wasn't one. Both numbers were right. They were answering different questions, and the page only told you one of them.

## What the query actually asked

Every period-scoped number on the page did the same thing. For each institution, take the latest follow-up on or before the end of the period, and count from that: which stage it's in, which region, who owns it.

The start of the period was accepted, passed through every function and never used.

So "November" meant "as of the last day of November", and "October" meant "as of the last day of October". That's almost the same population, one month older. Moving the window changed the date the snapshot was taken, not which rows were in it.

::motion one-edge-window

I wouldn't call the SQL wrong. "Where does everything stand on this date" is a real question, and a useful one. It just wasn't the question the date picker on the page was asking. A filter with a start and an end promises that both edges matter.

## Two questions, both legitimate

There are two different things a period can mean on a page like this.

A snapshot says where everything stands at the end date. A log says what happened inside the period. The spreadsheet is a log by construction: every follow-up is a new row, so filtering by month gives you that month's activity. The dashboard was a snapshot with a period picker on top.

The fix was a function that returns the institutions with at least one follow-up between the start and the end, and takes stage, status and region from the latest of those. If a field on that follow-up is blank, it falls back to the value recorded on the institution. Every period-scoped number now reads from it: the summary, the adoption page, the list and its CSV export. The previous period, which the growth chips compare against, reads from it too, so a comparison is between two windows of the same kind.

## Some numbers should stay snapshots

Not everything moved over. The list of stalled institutions, the ones with no follow-up since some date, is a snapshot by nature. Asking "what stalled during November" doesn't mean much. So it kept its meaning.

One thing did change. Days stalled used to be counted to today, whatever period you picked. They're now counted to the earlier of the period end and today, so looking at a past month shows the stall as it stood then, not as it stands now.

## The label is part of the query

The bigger lesson for me was that the page mixed the two kinds of number and said so nowhere. A reader had no way to know that one tile was a position and the tile next to it was activity.

So the total now carries its date, "as of" the end of the period. A new tile counts follow-ups inside the period, and its helper line says one institution can appear more than once. That sentence answers most of the confusion before anyone asks.

One tile had to go. It divided a snapshot count of stalled institutions by the number of institutions active in the period. Those are two different populations, so the result was a percentage far above a hundred. Nothing was wrong with either number. The division was the bug. The tile now gives the count alone and says it covers every institution that person owns, not only the ones touched in the period.

::fig two-labels

## Adding a meaning without breaking a caller

A day later the same thing surfaced in a different place. On the page for one person, the stall list ignored the period. That was by design: the screen that lists every open problem depends on the stall function being a snapshot.

I didn't want to change what that function meant for every caller. So it gained an optional parameter, `since`. Its default is nothing, which gives exactly the old snapshot. Only the person page and its export pass a value, so there the list, its count and its CSV follow the period. Everything else gets the old behaviour without changing a line.

::fig opt-in-period

I also kept the previous definition of every function I replaced in a rollback file next to the migration. A database function doesn't live in the app's git history the way a component does, and if a change like this surprises someone, the way back should be one file, not an afternoon of reconstruction.

## What I'd tell another engineer

- For every date-range filter, check that both edges reach the query. A start date that's accepted and ignored looks exactly like a working filter until someone compares it with something else.
- Decide for each number whether it's a snapshot or a log, and put that in its label.
- Don't divide one population by another. If the numerator and the denominator come from different questions, the ratio answers neither.
- When a shared function needs a new meaning, add it as an opt-in parameter whose default is the old behaviour.
- When two sources disagree, ask what each one counts before asking which one is wrong. Here neither was.
