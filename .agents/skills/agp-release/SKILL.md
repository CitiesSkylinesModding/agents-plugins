---
name: agp-release
description: Merge the open release PR, wait for the releases, then write their GitHub notes and a Discord message, and publish the notes on your go.
argument-hint: '[release tag ...]'
disable-model-invocation: true
version: 1.1.0
---

# Release

The arguments are zero or more release tags.
Given tags, run `git fetch --tags`, cover exactly those releases, and skip to "Write the notes".

## Merge and wait

1. Fetch, then wait for the release-please run of `main`'s latest pushed commit to finish.
2. If a release PR is open:
   - Stop if that run failed or `main` has unpushed commits.
   - Wait for `checks` to appear on its head commit, 10 minutes at most, and to pass.
     Stop if it never appears or fails.
   - Squash-merge it with `--delete-branch`, without asking.
3. Whoever merged the release PR, wait for every job of its merge commit's release-please run, npm and NuGet publishing included.
   If one fails, find out why and finish the release with the user before the notes.
4. `git fetch --tags`, then `git pull --rebase`.
   If the pull can't run, say so and go on.
5. Cover, oldest first, every release whose body lacks the "Full commits list" fold and whose `created_at` is the same as or later than that of the newest release that has it.
   If there is none, say there is nothing to release and stop.

## Write the notes

Each release covers one package, whose tags are `<package>-v<version>`:

| Package                 | Folder                          |
| ----------------------- | ------------------------------- |
| `coherent-gameface`     | `plugins/coherent-gameface`     |
| `gameface-devtools-mcp` | `plugins/coherent-gameface/mcp` |
| `unity-devtools`        | `plugins/unity-devtools`        |
| `unity-devtools-mcp`    | `plugins/unity-devtools/mcp`    |
| `cs2-modding`           | `plugins/cs2-modding`           |

For each release, read the full message of every commit in the package's folder from the package's previous tag to its own, and the diff where a message doesn't say what users notice.
A plugin's notes cover its MCP server too; a server's notes cover the server alone.

**Title:** `<tag>: <short title>`, naming the one or two changes that matter most.

**Body:**

```md
<notes>

**Full Changelog**: https://github.com/CitiesSkylinesModding/agents-plugins/compare/<previous tag>...<tag>

<details>
<summary>Full commits list</summary>

<release-please's own notes>

</details>
```

**Notes:** write for Cities: Skylines II modders, and other Unity or Gameface developers, who let a coding agent work on their mod or game and want to know what the agent or its tools do differently after the upgrade and what they must do about it.

- "User experience" section: each change in how a skill or tool behaves or what it shows, the one that matters most first.
  Each bullet opens on a bold sentence naming the skill or tool and what it now does, then says in two or three sentences what happened before and what the user sees or does now.
- "Fixes" section: every other change, one plain sentence each.
- Leave out a section with nothing in it.
  A release with one fix is a sentence or two, with no section.
- Write every skill name with its slash, in the title too: `/cs2-modding`.
- Breaking changes come before everything else, each with what users must do.
  One that needs a migration gets a "Breaking changes" section, with the room it takes, instead of a bullet.
- Say what users notice or must do, and skip the details behind it.
- Leave out CI, dependency, docs and internal changes that users don't notice.
  When nothing is left, the notes are "Maintenance release."
- A server whose folder only the release commit changed gets one line instead: it was released to keep its version in step with its plugin.
- Name Cities: Skylines II only in `cs2-modding`'s notes.
- Plain words and facts, no hype: never "major", "enhanced", "powerful", "seamless", "more effective".
- No author credits, no commit hashes.

**Fold:** every release gets it.
Keep an existing fold as it is and replace only what stands above it.
Otherwise fill it with the release's body if that is still release-please's own, or else with the version's section of the package's `CHANGELOG.md` at that tag.

## Write the Discord message

One section per covered plugin, reusing the bullets of its notes without their section headings, each cut to one sentence, with no blank line anywhere:

```
## <plugin> [v<version>](<https://github.com/CitiesSkylinesModding/agents-plugins/releases/tag/<tag>>)
- **<Bold lead>:** <what changed>
- <Small fix>
```

- Leave out the servers, and any plugin whose notes are "Maintenance release."
  If nothing is left, say there is no message.
- Adapt the format where a release fits it badly.
- Count the characters: the message stays under 2000, dropping the smallest fixes first.

## Show, then edit

Print one code fence per covered release, holding its title and full body, then one holding the Discord message.
Edit nothing on GitHub until the user says go; after a correction, show the result and wait again.
On the go, edit the title and body of every covered release, then copy the Discord message to the clipboard.
