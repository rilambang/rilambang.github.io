---
title: One phone, two names
tag: Behaviour
summary: Login called the phone "iPhone 13". A later request from the same phone called it "iPhone, iOS 17.6". Nothing crashed and both strings were true, which is why it took a tester comparing payloads to see that one person looked like two devices.
---
A tester compared two requests from the same phone and filed a defect. The login request said the device was an `iPhone 13`. A later request, same phone, same person, said it was an `iPhone, iOS 17.6`.

Neither string is wrong. It is an iPhone, it was running iOS 17.6, and it's an iPhone 13. But anyone reading those records on the server side sees two devices, and the app had no idea it was telling two stories.

::motion two-names

## Two helpers that sounded like synonyms

The cause was dull. There were two helper functions. One returned the device info, meaning the kind of device and the OS version. The other returned the model name. Their names were close enough that either one looks right when you're filling in a field called "device info". Login used one and the later request used the other.

I don't think a review would have caught it. Each request, read alone, is fine. You only see the problem when you put two payloads next to each other, and a diff almost never does that for you. The tester did, because the tester was looking at what the server received rather than at what the code meant.

That's the part I want to keep. A field that's sent from more than one place has a contract, even if nobody wrote it down: the same fact gets the same string. The compiler can't help, because both helpers return a `String`.

## Fix the producers, then follow the copies

Two places in the app built the later request. Both now read the model name, the same one login sends. That was the whole change: two files, a few lines each.

The other half of the fix is knowing where the value goes next. Two further payloads don't compute a device string at all. They copy the one stored when the later request was built. So they had been carrying the wrong string too, and they inherited the right one without being touched.

I like that shape. If those two had each called a helper themselves, I'd have had four places to fix and a fair chance of missing one. Compute a fact once, store it, copy it. Then a wrong value is wrong everywhere in the same way, and you fix it at the source.

::motion copy-from-source

## The table behind the name had gone stale

Choosing the model name everywhere put more weight on the code that produces it. iOS doesn't hand you "iPhone 13". It hands you a hardware identifier such as `iPhone18,4`, and the app keeps a table that turns identifiers into names people recognise.

When I opened that table, it had two problems. It stopped before this year's phones, so the newest models reached the server as raw identifiers like `iPhone19,2`. And it had an entry for an "iPhone 17 Air". There's no such phone. The product is called iPhone Air. My guess is that the number crept in because the rows around it had one.

The second mistake is the more interesting one. A missing row announces itself: the string looks odd and somebody asks. A wrong row looks finished, and it will sit there for as long as nobody owns the phone and reads the payload at the same time.

::motion stale-rows

## Copy the identifiers from something Apple ships

The tempting way to update a table like this is to search the web, find a list, and paste it. Those lists are often right, and some of them were written before the phones came out.

Xcode already has the answer on disk. Every simulator device type comes with a `profile.plist`, and that file has a `modelIdentifier` key. So the names I added came from the profiles in the Xcode I build with, one identifier per device type. It's a dull source, and that's what I want from a source.

It also told me where to stop. That Xcode had no simulator profile for one model I expected to add. I could have guessed the identifier from the pattern of the ones around it. I left the row out.

::motion vendor-row

## An honest fallback makes the gap safe

Leaving a row out is only comfortable because of what happens when a lookup misses. The app sends the raw identifier. That's ugly in a report, but it's exact, and anyone can turn it into a name later. The record isn't lost and it isn't false.

Compare that with a fallback that returns "iPhone" or the nearest known model. It reads better and it destroys the one piece of information you had. If a lookup can miss, let the miss pass the original through.

::motion raw-on-miss

The same reasoning explains why I didn't guess. A guessed row overrides the honest fallback with something that might be wrong, so a guess makes the table worse than a gap does.

## What I would keep

- If one fact is sent from several places, compute it in one function and treat its exact string as a contract.
- Rename or remove the helper that looks like a synonym. This fix only changed the callers, so a new call site could still pick the wrong one.
- Compare payloads across requests, not only each request against its own spec.
- Fill lookup tables from a file the vendor ships, and write in the commit where each value came from.
- When a lookup misses, send the raw value. Don't send a guess.

The code change was small enough to read in a minute. Finding it needed someone to put two correct strings side by side and ask why they weren't the same.
