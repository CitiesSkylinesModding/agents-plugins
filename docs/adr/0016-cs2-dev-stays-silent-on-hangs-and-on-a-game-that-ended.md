---
date: 2026-11-30
status: accepted
area: plugins/cs2-modding
---

# `cs2-dev` stays silent on hangs and on a game that ended

## Context

The hint and the monitor told the agent of two events beside errors: any new Crashpad report, and
the game going away with no `cs2-dev` stop.

Most reports were hang snapshots: Backtrace's watchdog writes one whenever the main thread stalls
past its timeout, which a boot or a save load does routinely. The game recovered
from nearly all of them, yet each event sent the agent reading logs and dumps.

The game going away with no stop was mostly the user closing it after the agent finished. The
event woke the agent, which took the exit for a failure and set out to investigate.

## Decision

A hint tells of a crash report only when the dump is no hang snapshot, and never of the game going
away. Crash reports come from two writers: Crashpad, and Unity's own crash handler, which takes the
crashes Crashpad lets through, an abort among them, and writes a `Crashes` folder under the game's
Temp folder.

A hang snapshot carries Crashpad's simulated exception code, which the game raises from the hang
watchdog alone, so the server tells it apart by reading the dump's exception record. A game that
ended is in reach of the agent already: a call that fails on it says so, and `pgrep` confirms it.

## Consequences

The agent wakes on crashes and errors alone, and a session the user closes ends quietly.

A game that freezes for good raises nothing: its hang snapshot looks like the ones it recovered
from. A death neither writer records, such as a kill, raises nothing either, until a call fails on
it. `restart` still keeps every Crashpad report of the ended run, hang snapshots included, as
evidence, and Unity's crash folders stay where Unity wrote them.

Reverse this when agents miss a freeze or a death that cost real work.
