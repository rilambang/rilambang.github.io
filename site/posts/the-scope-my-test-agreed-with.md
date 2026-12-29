---
title: The scope my test agreed with
tag: Tooling
summary: I gave an import job its own read-only Google account so the spreadsheet behind it could be private. The sign-in test passed. The first real run got a 401, because the export URL doesn't accept the scope that has "spreadsheets" in its name.
---
I look after a small import job that copies a Google Sheet into a database every night. It read the sheet the lazy way: link sharing was on, so the job could fetch the sheet's CSV export with a plain request and no login at all. That's convenient, and it means anyone who has the link can do the same.

So I wanted the sheet private, with the job signing in as itself. It nearly worked the first time. One word was wrong.

## An account that can do one thing

Google has a type of account for this, a service account. It's an identity for a program instead of a person, and it comes with an email address. I made one, gave it no roles in the cloud project, and shared the sheet with its address as a viewer, the way you'd share with a colleague. The job signs a short request with the account's key, gets back a token that expires, and sends it along when it fetches the sheet.

When you ask for that token you also say what it's for. That's the scope. Two of them looked relevant: `spreadsheets.readonly` and `drive.readonly`. I was reading a spreadsheet and I wanted the smallest permission that would do, so I asked for the first.

I wrote a test for the signing code, with a fake Google on the other end. It passed. I kept link sharing on while the new code went out, then made the sheet private and ran the import for real.

It failed with a 401.

::motion scope-export

## Two doors to the same rows

The name of the scope had sent me the wrong way. `spreadsheets.readonly` belongs to the Sheets API, the one where you ask for a range and get JSON back. My job wasn't using that. It was fetching the export address, the same kind you get when you download a sheet as CSV from the browser. As I found out, once the sheet is private, that address answers 401 to a token that carries only the Sheets scope. It wants a Drive one.

It's the same sheet, the same rows and the same account with the same sharing. The difference is which door you knock on, and the scope is a key to a door, not to the data.

While the sheet was open to anyone with the link, a successful run couldn't have settled it either way. The export worked with no token at all, so it working with mine would have proved nothing about the scope.

I changed one line to ask for `drive.readonly` and ran it again. The import finished, against the private sheet, with everything it was supposed to read.

## What the test had been testing

The test was green before the 401 and it was green after. It wasn't a bad test. It checked that the request was put together properly and that the token in the reply got used. It couldn't check the scope, because the fake server was mine. It accepted what I sent, and I'd written both sides from the same wrong assumption.

::fig scope-fake-real

A fake is good for the parts you control. For the part the other side decides, a fake repeats your own opinion back to you. Whether a permission is enough is always the other side's decision, so the only useful test is a real call against a real private file.

So the order mattered more than the test. The new code shipped while the old way still worked, and I made the sheet private when I could run the job by hand and watch it. Otherwise the nightly run would have found the 401 for me.

## The failure I'd rather have

A 401 is a polite failure. The one I worried about more was a login page.

If you ask for a private document without the right credentials, you don't always get an error. Sometimes you get a perfectly good web page inviting you to sign in. To a job that expects text and splits it on commas, a page of HTML is just a strange spreadsheet. It'll do its best with it, and its best could be an import with no usable rows, written over a table that had plenty.

So the import now looks at what came back before it parses anything. If it isn't CSV, the run stops with a message that says so. I'd add that check to any job that reads a file over the web.

::fig scope-login-page

When the first real run failed, it stopped before changing any data. That's what let me treat a wrong scope as a small correction and not as a repair job.

## A broader scope on a narrower account

`drive.readonly` sounds like a step backwards. It covers every file the account can see, where I'd wanted something that only covered sheets.

What saves it is that the account can see almost nothing. It has no project roles, and the only thing anyone ever shared with it is that one sheet. The scope says what kind of request the token may make. The sharing says what those requests can reach. If I can't make the first one tight, I can make the second one tight, and keep it that way by never sharing anything else with that address.

Afterwards I also tried the opposite test: six different ways of opening the sheet without signing in. All six got a 401. It's the check I'd forget if I didn't write it down, because "my job still works" says nothing about whether the door is shut.

## What I would keep

- Match the scope to the URL you call, not to the kind of file you're reading.
- Test permissions with one real call against something that's really private. A fake will agree with you.
- Ship the new way in while the old one still works, then close the old one while you're watching.
- Check that a response is the format you expect before you parse it. A login page is a successful response.
- When you lock something, test it from the outside too.

The fix was one word in one line. I'd have sworn the first word was the right one, and so would my test.
