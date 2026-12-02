# Dependency updates

Packages a dependency sweep deliberately left behind, and what would let them move.
An entry stays until its blocking condition is gone; the next sweep re-evaluates it and says so.
A declined adoption stays out until its reason no longer holds, and a docs pass entry records the last release whose notes were read, so the next sweep reads on from it.

## dotnet

- **Skipped**: 10.0 → 11.0 (SDK 10.0.403 → 11.0.100)
- **Reason**: SDK 11 is the STS band and buys this repo nothing it needs: every project targets net10.0 (the LTS band users run the shipped tool on) or net472. Moving would also turn `LangVersion latest` into C# 15 for the net472 test fixtures, and `mise.toml` would have to list the 10.0 runtime beside the 11 SDK, which carries only its own.
- **Blocked until**: a need for C# 15 or an SDK-only fix, or net10.0 nearing its end of support (2028-11).
- **Date**: 2026-12-02

## @types/node

- **Skipped**: 22.20.7 → 26.6.11
- **Reason**: the types track the shipped servers' `engines` floor (Node 22.4+), so an API newer than the floor fails the type check; a newer major would hide such calls.
- **Blocked until**: the `engines` floor moves to a newer major; then move to that major's types.
- **Date**: 2026-12-02

## bun docs pass

- **Read up to**: 1.4.5
- **Date**: 2026-12-02

## node docs pass

- **Read up to**: 26.14.0
- **Date**: 2026-12-02
