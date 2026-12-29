---
title: Excluded is not skipped
tag: Build systems
summary: My linter was told to ignore the build folder. It ignored the results and still walked every file in there, on every lint and every Xcode build. Naming the folders I wanted, instead of the one I didn't, took a no-change build from about a minute and a half to about twelve seconds.
---
I set out to do a round of performance work on an iOS project, and the biggest win was in the linter. The plan was the usual one: measure first, rank what the measurements show, then fix from the top. Near the top was a tool reading a folder I'd told it to leave alone.

Building the app with nothing changed took about a minute and a half. Not a clean build, and not a build after touching a shared module. Nothing had changed at all, so in theory there was nothing to do.

## The line that looked right

SwiftLint runs as part of the Xcode build. Its configuration had an `excluded` list, and the local `build/` folder was on it, which is what anyone would write:

```
excluded:
  - build
```

It's easy to read that line as "don't go in there". What it means, in the version I use, is closer to "don't report anything from in there". The linter still walks the excluded folder to work out which files it should leave out. My `build/` had grown to many gigabytes of output. All of it was walked and thrown away, every time.

::motion excluded-walk

The output gives no hint of this. The findings are correct, and nothing from `build/` shows up in a report, so the exclusion looks like it's working. It is working. It was also most of the time a no-change build took.

## Why it's hard to notice

A slow step that produces the right answer is hard to see. If the linter had reported a violation inside a generated file, that would have sent me straight to the config. A run that only gets slower as a folder grows doesn't send anybody anywhere.

It's also hidden by where it runs. A lint phase inside a build doesn't feel like linting. It feels like Xcode being Xcode. "The build is slow" is a complaint about a total, and nobody complains about a phase until something breaks the total into phases.

So measure the phase on its own. A full lint took most of a minute here. When a number like that makes no sense for the amount of source you have, stop reading the config and start asking what the process is reading.

## Say what you want, not what you don't

The fix was to turn the list around. Instead of excluding the folder I didn't want, I listed the folders that hold source:

```
included:
  - App
  - AppTests
```

Those names are placeholders, but the real change is just as short. I did the same for the config that lints the app's local packages. With nothing outside those folders to consider, the linter never opens `build/`.

A full lint went from most of a minute to under half a second. The no-change build went from about a minute and a half to about twelve seconds. Then I compared the findings from before and after, and they were the same. That comparison is the part I'd insist on. A linter that suddenly finishes in half a second might be fast, or it might be linting nothing, and both look identical from the outside.

::fig lint-same-findings

## The two lists fail in opposite directions

An include list isn't free. It moves the risk, and it's worth being clear about where.

With an exclude list, anything new is linted by default. Forget to update it and you get noise or slowness: a generated folder shows up, the report fills with violations nobody wrote, or the run quietly takes longer. That's annoying, but the code you care about is still covered.

With an include list, anything new is ignored by default. Add a top-level source folder, forget the config, and that code is never checked. No error, no warning, and a green result that's a little less true than it was.

::fig lint-list-failures

I still took the trade. In this project, folders with source in them are added rarely and on purpose, while `build/` grows by itself every day. The list that needs a human to update it should be the one that changes when a human does something. If your source folders move around a lot, the answer may be different, or you may want a small check that every folder with Swift files in it is on the list.

## It isn't only the linter

Any ignore list deserves the same suspicion. "Exclude" can mean at least two things. The tool can prune, which means it reaches the folder and never goes in. Or it can filter, which means it goes in, collects everything, and drops the results at the end. Both give you the same output. Only one of them saves you the work.

You usually can't tell which one you've got from the documentation, but you can tell in a minute from the clock. Time the tool, move the excluded folder somewhere else, and time it again. If the number changes, the folder was never skipped.

## What I would keep

- Time a build with no changes. It should be close to nothing, and whatever is left is pure overhead you pay all day.
- When a tool is slow, ask what it reads before you ask what it computes.
- Prefer naming the inputs when the junk grows by itself and the source doesn't.
- After any speed-up in a checker, compare its findings with the old run. Fast and empty look the same.
- Keep build output out of the project folder if you can. Every tool that walks a tree will find it eventually.

This one didn't make the app any faster. It made every build after it faster, and the whole change was a list of folder names.
