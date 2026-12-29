---
title: The backup that said ok
tag: Tooling
summary: A nightly backup script had set -e, a check on the dump and a log line for failures. I fed it a dump that died halfway. It logged "backup ok 0 tables", exited zero and deleted a good backup to make room. The cause was two characters that were there to handle errors.
---
The script did everything you'd want from a small backup job. It dumped the database, checked the dump, kept the newest seven files and deleted the rest. It started with `set -e`, so any failing command would stop it. And the line that ran the whole thing had a fallback, so a failure would be written to the log instead of vanishing.

It came up in an audit I ran with a coding agent over a small server setup. Reading the script, I'd have passed it. So the useful step was to stop reading and break something: run a copy of it with a dump command that dies halfway through.

It logged `backup ok 0 tables`. It exited zero. Then it deleted a good backup, because the new file made eight.

::motion backup-or

## Two characters turned the safety off

The line looked roughly like this:

```
set -e

run_once() {
  dump_database
  check_dump
  delete_oldest
  log "backup ok"
}

run_once || log "FAIL"
```

I read that last line as "run the backup, and if anything in it fails, log it". The shell reads it differently. When a command sits on the left of `||`, you've told the shell you're going to handle its failure yourself, so `set -e` is ignored for that command. If the command is a function, it's ignored for every line inside the function too.

So the dump fails, and nothing stops. The check runs. The delete runs. The log line runs, and it succeeds, so the function as a whole returns success. The `||` never fires, because from the outside nothing failed.

This isn't a bug in one shell. The POSIX standard describes it, and it applies to `&&`, to `!`, and to the condition of an `if` or a `while` in the same way. Putting another `set -e` inside the function doesn't bring it back.

The part I find uncomfortable is that the script would be safer with less care in it. A bare `run_once` stops at the dump. The fallback is what lets it carry on.

::fig backup-contexts

## The check looked and didn't stop

There was a check on the dump, and the log even carried its result: zero tables. The information that the backup was worthless was printed in the same line that called it ok.

That's the same defect again. The check relied on `set -e` to turn a bad result into a stop, and `set -e` wasn't in force. A check like that is only half a check. The other half is whatever happens when it says no, and here that half was switched off from a line further down the file.

It also shows why I don't put much weight on a log that says ok. The word was written by the same process that had just failed, at a point it reached only because it didn't notice.

## The rotation makes it worse

A failed backup that leaves the old ones alone is a bad night. You find out late, but you still have yesterday.

This one rotated. Every failed run produced a file, the file counted as the newest, and the oldest good one was removed to keep the count at seven. After seven bad nights in a row there'd have been seven files, seven lines saying ok, and nothing to restore from. Anyone glancing at the folder would have seen exactly the right number of backups.

::fig backup-shelf

So the order matters. Deleting is the one step in the script that can't be undone, and it should only be reachable once the new file has proved itself.

## A separate process keeps its own rules

The fix I tested was to have the loop start the script again as a child process instead of calling the function:

```
case "$1" in
  once) run_once ;;
  *)    sh "$0" once || log "FAIL dump" ;;
esac
```

It looks almost the same. The `||` is still there. The difference is that the parent only ever sees an exit code. Inside the child, `run_once` is a plain call with nothing on its right, so `set -e` applies and the first failing command ends the process. The child exits with an error, the parent logs it, and the delete never happens.

On a scratch copy I ran both cases. With the broken dump, all the good backups were still there afterwards and the log said FAIL. With a healthy dump it still worked as before. I wouldn't have trusted the change with only the second result, because the original passed that one too.

The other way is to stop depending on `set -e` for anything that matters and write `|| return 1` after each step that must succeed. It's more typing and it's plainer to read. In a script with three steps, I think either is fine. What isn't fine is a script whose safety depends on how somebody calls it.

## What I would keep

- Search your scripts for a function call followed by `||`, or sitting inside an `if`. If that function relies on `set -e`, it doesn't have it.
- Test the failure, not only the success. Put a fake command that exits halfway first in the `PATH` and see what the job says about itself.
- Delete old backups last, and only after the new one has passed its check.
- Make the check refuse, loudly, on zero tables. A number in a log line isn't a decision.
- Restore one now and then. It's the only test that doesn't take the script's word for it.

`something || log "failed"` looks like the responsible way to write it, and for a single command it is. Check what's on the left first.
