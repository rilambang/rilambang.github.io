---
title: A transcript is not a listen
tag: Tooling
summary: The narration on my TechFlops videos is synthetic, and I check it by running every line back through speech to text and comparing it with the script. This week that check flagged audio that was fine, passed audio that was wrong, and nudged me into tuning a spelling for the checker instead of the viewer.
---
TechFlops is my channel of short animated explainers about everyday technology. The narration comes from a text-to-speech voice, and most of the voicing runs in agent sessions that can't hear anything. So the pipeline checks itself the only way it can: it runs each voiced line through Whisper, compares the words with the script, and lists the lines that differ.

That check is genuinely useful. It catches a swallowed word and a clipped ending, and it found a mispronounced name this week. But it's a stand-in for an ear, and this week it showed where the two part ways, in both directions.

## A flag that was the checker's fault

Two lines came back with their second sentence missing. The obvious reading is that the voice dropped it, and the obvious fix is to voice the lines again.

The audio said otherwise. Both files were full length, about seven seconds and six, which is too long for one sentence. The transcription had been run on its fast setting, a beam size of 1, and on those two lines it simply stopped after the first sentence. Run again with a beam of 5, it heard everything. The audio had been fine all along. Only the word timings needed redoing.

::fig beam-dropped

Earlier in the week the same kind of thing happened on a smaller scale. A line that opened with "But" came back as "put", and another lost its first word, "Would". A little silence before each line and a larger model, and both came back as written. Voicing them again wouldn't have helped anyway: the voice runs with a fixed seed, so the same text gives the same audio.

So now, when the check flags a line, the first question is whether the checker can fail in that particular way. Rerun it more carefully before touching the audio.

## A pass that was wrong

The opposite case is worse, because nothing flags it.

One long video says "JPEG" in eighteen lines. Listening to a preview, I noticed that it was sometimes said as a word and sometimes spelled out, J-P-E-G. The transcript couldn't show that. Whisper writes "JPEG" or "JPG" for both, so a check that compares letters passes both readings.

::motion same-text-two-sounds

The fix was a spoken spelling. Each line can carry a `say` field that the voice reads instead of the caption text, and those eighteen lines now say "jay-peg". The captions don't change.

But I still needed a way to tell whether it worked without listening to all eighteen, and the transcript was no help. Word timings were. Spelled out, the word had taken 0.7 to 0.84 seconds. With the new spelling, sixteen of the lines came in between 0.29 and 0.56. Two plurals came in at 0.64 and 0.65, just over the 0.6 limit I'd set. That was probably the word stretching before a comma, but the numbers couldn't prove it either way. So those two went to a human as short clips, and they were fine.

That's the pattern I want to keep. When a word has more than one spoken form, like an acronym or a name, a word match tells you nothing. Find a second signal, and when that's ambiguous too, hand over the exact clips, not the whole film.

## Tuning for the checker

A company name in one story came back as a different, real word. The voice was reading a respelling meant to fix its pronunciation, and the respelling wasn't working. I tried five spellings. Only one came back as the right name in both sentences it appears in, and that's the one the voice reads now.

Look at what I optimised, though. I picked the spelling the transcriber accepts, not the one a viewer hears correctly. Usually those agree. But if I keep adjusting the input until the checker is happy, I'm training against the checker, and the checker isn't the audience. A change like that deserves one human listen, even when the check is green.

Sometimes the checker is a fair proxy. "Brilliant guessers" came back as "brilliant guesses" from both models, and in that voice the two really do sound almost the same. A viewer could hear it the same way, so the suggestion was a word on screen at that moment, not a new voice.

## Checks have assumptions built in

One more blind spot came from a different gate. The channel has a rule that the second line of a Short should start within five seconds. The gate that checks it estimated timing at the old voice's pace. When I switched to a slower voice, one Short's second line moved to 5.1 seconds, and the gate still passed it, because it was still assuming the old speed.

A check is written against the thing it checks. Change the thing, and its assumptions need checking too.

## Four corners

Put together, a transcript check has four outcomes, and only two of them are what they look like.

::fig checker-quadrants

A flag can mean the audio is wrong, or the checker is. A pass can mean the audio is right, or that the mistake is one the transcript can't represent. That last corner is the quiet one, and it's the one that reaches viewers.

## What I do now

- Treat a flag as a question about the checker first, and rerun it on a careful setting before re-voicing anything.
- For acronyms and names, set the spoken form explicitly and check something besides the words, like duration.
- When I tune an input until a check passes, I say so in the report and get one human listen.
- Write down what each gate assumes, so a change of voice or pace sends me back to it.
- End every voicing report with timestamps to listen to. One line, "rules" heard as "rule", never resolved this week. It's on that list, which is where an unresolved flag belongs.
