---
title: The sheet that measured itself
tag: Behaviour
summary: A bottom sheet sized itself from the height its own scroll view reported, and a tester's phone on iOS 18 crashed when it opened. I deleted the measurement instead of taming it, accepted some white space, and committed the fix with a plain note that I couldn't reproduce the crash.
---
A tester opened a bottom sheet on an iPhone running iOS 18 and the app crashed. The sheet did one simple thing: it showed a longer text at full size. The code behind it did something less simple, because I wanted the sheet to be exactly as tall as the text.

## A nice touch with a circle in it

SwiftUI lets a sheet rest at a fixed height through a detent. If you know how tall the content is, you can hand that number over and get a sheet that hugs a short text and grows for a long one. It looks considered. A half-empty sheet under two lines of text looks like nobody cared.

To know the height, the sheet used a `GeometryReader` on its own scroll view's content. The measurement was stored, and the detent was computed from it. Roughly this, simplified:

```
.presentationDetents([.height(contentHeight)])
```

Read it as a sentence and the problem is there. The sheet's height depends on a measurement taken inside the sheet. Change the height and the inside lays out again. When the inside lays out again, the measurement runs again. Usually the second number equals the first and everything settles. "Usually settles" is a property of one layout engine on one OS version, and I was treating it as a guarantee.

::motion height-circle

## The seed value was the warning

There was one more detail, and looking back it should have stopped me. On the first frame there's no measurement yet, so the height needs a starting value. A small one would flash a short sheet before the real height arrived. So the value was seeded with `CGFloat.greatestFiniteMagnitude`, to keep that first frame from looking wrong.

It also means the computation started from a height about as large as a floating point number can describe.

I don't know that the seed is what crashed. I do know what it was for: it hid a frame in which the design didn't have an answer. When I need a magic number so nobody sees the first pass, the layout is telling me it needs two passes to be correct, and I've decided to conceal one.

::motion huge-seed

## Deleting it was the smaller fix

I could have kept the idea and made it safer. Clamp the seed to the screen height. Ignore changes under a point. Measure off screen first and present afterwards. Each of those is reasonable, and each keeps the circle and adds a rule about how fast it may spin.

I removed the detent and the reader that fed it. It's now a plain sheet. The system decides how tall it is, and the content scrolls inside. The diff took out far more lines than it added, and what's left has nothing in it that I need to explain.

::motion one-owner

The cost is real and I put it in the commit message: there's white space under a short text. I'd made the sheet hug its content to avoid exactly that. But a crash report on one side and some empty space on the other isn't a close call, and I'd rather write the trade down than have someone "fix" the white space next year by bringing the measurement back.

## I couldn't reproduce it

This is the uncomfortable part. I had no iOS 18 device and no iOS 18 simulator runtime on my Mac when I made the change. I never saw the crash happen, so I never saw it stop.

What I could check was narrower. The app built on a real phone with the new sheet. The package's tests rendered the sheet and passed. Neither of those says much about the crash, because neither of them ran on iOS 18.

::motion not-verified

So the commit message has a line that starts with "Not verified", followed by the reason. It costs nothing to write and it changes what happens next. The tester knows to try that exact phone first, and doesn't read "fixed" as "confirmed". And if the crash comes back, whoever picks it up knows that the cause was an argument from the code, not an observation.

I think the argument is a good one. The circular dependency was there, the crash came when that sheet opened, and removing it removes a whole category of behaviour I couldn't reason about. It's still an argument.

## Spotting the next one

The pattern is easier to see once you stop thinking about sheets. A view measures something, writes it to state, and that state changes the size of something that contains the view. It can be a header that shrinks based on the offset of the list below it, or a card that matches the height of its own text.

The question I ask now is which way the size travels. If a parent proposes and a child answers, that's layout. If the child's answer is stored and then becomes the parent's next proposal, that's a loop, and it needs either a proof that it ends or a different design.

::motion size-direction

## What I would keep

- Let one side own the size. If the system can own it, let it.
- Treat a seed value that exists to hide the first frame as a design problem.
- Prefer deleting a loop to adding rules that slow it down.
- Write the visual cost in the commit, so nobody mistakes it for an oversight.
- If you couldn't reproduce the bug, say so in the commit, with the reason.
- Keep every OS version you support within reach, at least as a simulator. I had no iOS 18, so I couldn't check the one thing that mattered.
