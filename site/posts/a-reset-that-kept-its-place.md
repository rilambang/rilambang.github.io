---
title: A reset that kept its place
tag: Behaviour
summary: A Clear control on a long SwiftUI screen did its job and threw the reader back to the top of the page. The reset was riding on view identity. Moving it into an environment value let each part empty itself in place, and it turned up a nil that meant the opposite of empty.
---
The screen is a long `ScrollView` with several kinds of input stacked in it: a text box, a list you reorder by dragging, a board where you draw connections between two columns, a list of ticks, and a web view that renders some of the content. I added a control that clears whatever the reader has entered on that screen.

It went to testers, it cleared everything, and the first note back was a question: could it be done without refreshing the page, because the refresh takes you back to the top?

That was a fair question. On a long screen, the scroll position is the thing the reader has invested in. They clear because they want to try again right there, not to start the page over.

## Why I reached for identity

Most of the state on that screen isn't in the model. The text box keeps its text in `@State`. The ordering list keeps its own order while you drag. The board keeps the lines you've drawn. The tick list keeps which rows are ticked. The web view keeps a selection inside its own page. Clearing the stored answer doesn't reach any of that.

The quick way to make all of them forget at once is to change their identity. Give the answer area an `.id` that includes a token, bump the token on Clear, and SwiftUI throws the old views away and builds new ones with fresh state. Roughly:

```
answerArea
    .id(clearToken)
```

It worked, and I'd written down that this was the point: rebuild, so nothing is left behind.

::motion rebuilt-to-top

## Identity carries more than state

When identity changes, SwiftUI isn't resetting a view. It removes one and inserts another. Inside a `ScrollView`, that swap collapses the content for a moment, and the scroll view anchors itself again on the content it now has, which starts at the top.

The offset belongs to the scroll view, but it's measured against the content, and I'd just replaced the content. "Rebuild" was an accurate description of what I asked for. It just wasn't what the reader wanted.

Identity is the right tool when the thing on screen really is a different thing. Here that means a different item, or a different text size, because the layout starts over anyway. Clearing isn't either of those. It's the same thing, changed.

## Send a signal, not a new view

So the answer area keeps its identity for those two cases only, and the clear travels as a value in the environment. Each component reads it and empties its own state when it changes:

```
answerArea
    .id(AnswerIdentity(item: index, textSize: size))
    .environment(\.clearToken, clearToken)

// inside each component
@Environment(\.clearToken) private var clearToken
// ...
.onChange(of: clearToken) { text = "" }
```

Nothing is removed or inserted, so the scroll view has nothing to re-anchor on. The offset survives.

::motion cleared-in-place

There's a cost, and I'd rather name it. The `.id` version was one line. The signal version is a small handler in every component, the web view included, whose selection lives inside its own page. But the one line didn't remove that work. It hid the fact that each component owned state, and paid for the hiding with the reader's place on the page. The handlers are just that ownership written down.

## The nil that meant "keep it"

Moving the reset exposed something I'd have missed otherwise. For the connection board, "no answer" was written as `nil`. Elsewhere, the code that reads the current answer treats `nil` as "nothing new here, use what's stored". So a cleared board would quietly get its old connections back the next time anything asked.

The fix was an empty answer: a real value with nothing in it. The save path reads that as a change to send, and the item reads as unanswered.

::fig empty-not-missing

The ordering list had a cousin of the same problem. Before the reader touches it, it shows the items in a starting order. That starting order isn't an answer, but if you store it as one, a cleared list counts as answered the moment it's drawn. It's not stored now.

Both are the same mistake from opposite sides. One stored nothing and was read as "keep the old one". The other stored something that wasn't a choice and was read as a choice. When a value can be missing, empty or a default, each reader of it needs to agree on which is which, and the only way I know to check is to follow the value to every place that reads it.

## What I'd check next time

- Before resetting state with `.id`, list what else hangs on that identity: scroll position, focus, a running animation, a web view's loaded page.
- Keep identity for "this is a different thing" and use a signal for "this thing changed".
- When clearing a value, check what every reader does with missing, empty and default. They aren't the same answer.
- Try the reset on the longest content, scrolled near the bottom. A short screen has no position to lose, so it can't show you the bug.
