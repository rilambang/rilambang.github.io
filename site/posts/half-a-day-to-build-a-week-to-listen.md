---
title: Half a day to build, a week to listen
tag: Tooling
summary: My ops team asked for a dashboard to replace a BI report and a 24,000-row spreadsheet they maintained by hand. The first version took half a day. Proving the copy was true, showing the bad data, and getting a 24,000-row page down to 13 KB took the rest of the week.
---
My ops team asked me for a dashboard. What they had was a BI report, a set of charts somebody rebuilt when they had time, and a spreadsheet with about 24,000 rows in it that they maintained by hand. Every follow-up was a new row. The current state of a school was whatever the newest row said, read by a person.

The sheet was not the problem. It was doing a database's job with a spreadsheet's tools.

The first version took half a day: the sheet imported once into Postgres, a Next.js app deployed to a host, sign-in for the 17 people who already had access to the sheet. Nothing runs on my Mac, and nothing needs to. I'm an iOS engineer. I had never shipped a Next.js app before, and I don't think that's the interesting part of this story.

## Prove the copy before you build on it

The first thing I built was not a screen. It was a comparison.

The import kept a copy of every non-empty row: 24,194 of them. Both sides then computed a hash set from the same fields — NPSN, date, stage, category, portal status, PIC and source. The result was 24,141 follow-up rows on the sheet and 24,141 in the app, zero rows only in the sheet, zero only in the app. Read back afterwards, none of the 24,194 source rows had changed in any of the 13 stored fields. Revenue outlook and target matched to the rupiah.

::motion parity

Only after that did the screens matter. Before it, every number the app drew was a guess with good typography. What parity bought me was not confidence. It was a split: when someone says a number is wrong, the question becomes "is the data wrong or is the view wrong", and the first half is already answered.

## Show the mess

The sheet had rows that could not become institutions, and no chart could show you that. So the first screen I insisted on lists the problems.

Today it holds 53 rows with a school name and no NPSN, 118 NPSN that fail the format check, 234 rows that look like duplicates and 24,207 rows missing a field. That is 24,612 open issues, and each one has a button and a record of who dealt with it.

::shot need-actions-mock

The temptation in a dashboard is to filter those rows out and draw a clean chart. I think that is the wrong trade. A dashboard that hides its own mess teaches people to trust a number that quietly excludes the rows with no NPSN, and then the count of institutions looks complete and is not. My rule since this build: invisible bad data is a bug, not tidiness.

## Then the data said two things I didn't expect

The first was a label lying to me. Every per-PIC table had a bucket called "Tanpa Wilayah", without a region. It reads like a geography problem. It never was one. In this year's view, 7,602 of 9,210 institutions had no PIC at all; the bucket was the absence of an owner wearing a place name.

The second was the stage chart. 94% of the institutions sitting in Inisiasi had been there for more than 30 days, and the average time in that stage was 180 days. Inisiasi is where a school enters the pipeline. It had turned into where schools wait.

Those two sentences were worth the build on their own. Neither was in the brief, and I could not have found either one until the data was in a shape where I could ask. The PIC field I deliberately did not fill in: a missing owner is ownership data, and inventing one to make a table look finished is worse than showing an empty cell with a count next to it.

## The half day turned into a week

Then the team used it, and the work changed shape. Everything below came from someone using the thing, not from the original plan.

- Loading states. A slow query used to look like a button that did nothing, so people pressed it twice and stopped trusting the result. A skeleton is not decoration; it is the difference between working and broken.
- Tooltips that open on tap, not only on hover, because most of the reading happens on a phone.
- A TREG filter, because TREG is the slice the team actually argues about.
- A pipeline stage you can click, which lists the schools behind that bar, longest stuck first, with the days visible.
- An append-only edit history, so every change has a name, a time and a before-and-after. Nothing is rewritten in place, and there is no delete anywhere; duplicates are merged softly, so the losing row still exists.
- A weekly default period. Their report meeting is every week, and a dashboard that opens on the last 30 days makes the first sentence of the meeting "let me change the dates". A default period is a product decision, not a preference.

One small thing I keep coming back to: a table that shows six rows with no page count reads as "that's all there is". The number and the pager are part of the data.

## A page that ships 24,000 rows is a download

The first version built a snapshot of the whole database inside the app and computed every chart from it in JavaScript. Each page load shipped 2.3 MB, and a cold start took 75 seconds. That is not slow. That is a different product.

I measured before I touched it, which is how I know the 75 seconds was real and not a feeling. The fix was to stop moving rows. The aggregations became SQL functions that return the totals, and a page now arrives with about 13 KB behind it. The cold start went to 0.26 seconds, every warm page comes back in under a second, and a test fails the build if the payload drifts past its budget.

::motion payload

Two lessons, and the second one is the one I paid for. Measure first: the number was worse than the complaint. And the cheapest row is the one the database never sends.

## Three things I'd tell another engineer

**Prove parity before you add a feature.** A dashboard is a claim about data you did not create. Until both sides agree row for row, every screen you build is an opinion.

**Let the meeting cadence choose the default period.** Whatever range the report meeting uses is the range the page should open on. It sounds too small to matter, and it was the first thing everyone noticed.

**Treat invisible bad data as a bug.** A filter that hides 53 rows is a filter that changes the total. Count them, show them, and give someone a button.

Two honest notes before I stop. This was built on free tiers, and the risk that actually needed a decision was the licence, not the limits. And animations only help when they explain where something came from: a page that slides in from the right says you went deeper, a row that fades in for no reason just makes you wait.

The dashboard is in use and the sheet is on its way out. That is the only review that counted.
