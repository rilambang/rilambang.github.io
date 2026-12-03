---
title: A view that ignores taps ignores scrolls
tag: Behaviour
summary: Touches were switched off on a small web view so the row behind it could be tapped. That also switched off scrolling, so anything taller than the box couldn't be reached. The fix removed code, and it cost one shortcut.
---
This week I shipped a patch release for a box that wouldn't scroll. The box shows one option in a list. Its content is HTML, so it's drawn by a small web view, and the box has a fixed height. When the content was taller than the box, the bottom of it was cut off with no way to get to it.

The scrolling wasn't broken. Our own code had switched it off, with a setting that was meant to do something else.

## The line that did two jobs

Each row is a button. Tap anywhere on it and that option is selected. The trouble with putting a web view inside a button is that the web view is a real UIKit view with its own gesture recognisers, so it takes the touch first. You tap the text and nothing gets selected.

The usual answer is short:

```
OptionWebView(html: option.html)
    .allowsHitTesting(false)
```

Now the touch goes straight past the web view and lands on the button. Tapping the text selects the option. It looks finished, and with short content it is.

But hit testing doesn't know about taps. It answers a question that comes before any gesture exists: which view does this touch belong to? If the answer is "not this one", the view doesn't get the tap, and it doesn't get the drag, the long press or the pinch either. The intention was "let taps through". What the code said was "this view can't be touched".

::motion taps-off

## Why it's easy to miss

It's a bug that needs the right content. With a short option there's nothing to scroll, so a view that can't scroll and a view that doesn't need to look the same. You need an option taller than the box before the two come apart.

It was also built on purpose. The switch applied to text and picture options, which are exactly the kinds where tapping the content to choose it feels natural. The code read as a considered decision, and it was one. It only considered one gesture.

And a screenshot can't show it. The top of the content is in place, clipped neatly at the edge of the box. A picture of a box that scrolls and a picture of a box that doesn't are the same picture.

## Give the view its touches back

There are ways to keep both. You can leave hit testing on and add a tap recogniser to the web view that reports back to the row, set up to work alongside the scroll gesture. That's a legitimate design. It's also a bridge between two gesture systems, inside a list, for a patch release whose whole purpose was to make some content reachable.

The change I shipped goes the other way. The web view owns its touches again, all of them. The row still has a radio circle next to the content, and the circle still selects the option. The diff is mostly deletions.

::motion touches-back

Something was lost. Tapping on the content itself used to select, and now that touch belongs to the web view. I think that's the right way round. A missing shortcut costs someone a slightly more careful tap on a control that's plainly there. Missing content has no workaround at all, because you can't choose well between options you can't read.

That comparison is the one I'd use again. When two gestures want the same area, ask what happens to a person who loses each one. If one of them has another route and the other doesn't, the one without a route wins.

::motion which-gesture

## A fixed height is a promise to scroll

There's a layout lesson under the gesture one. A fixed-height box around content you don't control is a decision that some content won't fit. Once you've made it, scrolling stops being a nicety that comes with the web view. It's the only thing that keeps the layout honest.

So the two settings have to be read together. One said how tall the box is. The other said the box ignores touches. Each is fine alone. Together they say that anything below the fold doesn't exist.

I now read `.allowsHitTesting(false)` as a claim about the content: there is nothing in here that anyone needs to touch. For a decorative gradient or an icon over a button, that's true. For anything that can overflow, I have to check.

## Test with the content that hurts

The check is cheap, which is the annoying part. Put one option in the list that's three times taller than the box, and try to read the last line. It takes less time than opening the simulator.

It has to be a person or a UI test that drags, though. A test that renders the view and compares the picture will pass, for the reason above. The assertion that matters is that the last line can be brought on screen.

::motion drag-to-end

## What I would keep

- `.allowsHitTesting(false)` removes every gesture. If you only want to pass taps on, it's the wrong tool.
- A fixed height around content you don't author needs working scroll. Review the two together.
- When gestures compete, keep the one that has no other route.
- In a patch release, prefer the fix that deletes the cleverness over the one that adds a second layer of it.
- Keep one oversized sample in your test content and drag it to the end.

The bug was one modifier and the fix was removing it. The mistake underneath was smaller than either: the code had a gesture in mind, and the API was talking about touches.
