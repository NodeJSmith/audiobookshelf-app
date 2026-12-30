# REVIEW.md — ABS+ (repo root)

ABS+ is Android only. `ios/` is upstream's code, kept so upstream changes still cherry-pick cleanly.
It isn't built or tested here, so a flaw in it, or a change that would break it, isn't a finding.

## Plugin Bridge
The shared Vue code calls native plugins (`plugins/capacitor/` names them) implemented in
`android/app/src/main/java/com/audiobookshelf/app/plugins/`. When a call's arguments change, or what
a value means (an index vs a time, ms vs seconds, `0` as "current"), does the receiving Kotlin method
accept the new form? Read the native method. Watch for one that resolves `success: true` while
ignoring the value.

## Events Across the Bridge
When JS starts listening for a plugin event (`addListener('on...')`) or one is renamed, does the
Android plugin still emit an event under that exact name, with the payload fields JS reads?

## Time Units Across the Bridge
Does a time value crossing the bridge mean the same thing on both sides: seconds or ms, book time
or real time?

## Upstream Cherry-Pick Surface
ABS+ still cherry-picks fixes from advplyr/audiobookshelf-app. Does the change edit upstream files
beyond what it needs (reformatting, renames, moved code), or could it be additive instead? Does a
change written here, not cherry-picked, edit `ios/` or strip iOS branches out of shared code?
