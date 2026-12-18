---
project: conventions
date: 2026-12-17
title: "One set of rules, checked on every repo"
summary: "My repos each kept their own copy of the same rules, and the copies had drifted. Conventions now holds them once, and six repos run its check on every pull request."
kind: build
status: building
by: routine
stack: [github-actions, github, claude-code, markdown]
cover: ./flow.svg
coverAlt: "Flowchart: the public conventions repo holds the rules, shared files and commit lint. A shared workflow, pinned to one commit, runs them on each repo's pull requests. A branch ruleset kept in Terraform makes the check required, so a pull request merges only once it passes."
links:
  - label: "PR 1: rules, shared files, checks and owen-mode"
    href: "https://github.com/odonckers/conventions/pull/1"
  - label: "PR 2: only claim checks that run"
    href: "https://github.com/odonckers/conventions/pull/2"
  - label: "PR 7: Raycast Store checks"
    href: "https://github.com/odonckers/conventions/pull/7"
  - label: "Rules"
    href: "https://github.com/odonckers/conventions/blob/main/RULES.md"
---

Every repo of mine had an agent file that retyped the same rules: lowercase Conventional Commits, exact version pins, how to write a changelog. The copies drift. When I compared them, Berean, domestic-ui and Redline each had a different `.editorconfig`. A rule that lives in six places is six rules.

Until today, Conventions was a description of an idea. Today it became a check.


## What's in it

- **RULES.md.** Each rule, where it came from, and what enforces it. A rule with nothing behind it says so.
- **Shared files.** One copy of `.editorconfig`, and of `.npmrc` with `save-exact` for Node repos. A sync script copies them into a repo, and `--check` fails when a repo's copy has drifted.
- **Commit lint.** Lowercase Conventional Commits, header at most 100 characters. It uses only Node's standard library, so no repo takes on a lint dependency to follow it.
- **A shared workflow** that runs both. A repo calls it from its own CI, pinned to one commit of conventions, so a change to the rules never lands on a repo by surprise.
- **owen-mode**, a Claude Code plugin with a skill that tells agents how I like work done. It sits on top of the pstack skills I already use.

The tests run on real history. The commit lint test uses old headers from domestic-ui (`Docs: header diagram…`) that should fail, and the sync test uses domestic-ui's real `.editorconfig`. Before anything was adopted, `sync --check` failed on domestic-ui and Berean, as it should.

## Telling the truth about enforcement

The first version of RULES.md said my infra repo enforced squash merges and a branch ruleset everywhere. It didn't yet: rulesets covered one repo, and merge settings weren't managed. A second pull request marked those rows as planned. A rules page that claims checks it doesn't run teaches people to ignore it.

## Rolling it out

Redline went first, then Berean, Calmshell, this site, domestic-ui and Tessera, each in one small pull request: sync the shared files, call the workflow, link the rules from the agent file. No code changed in any of them.

A check that can be skipped is only advice, so my infra code then made `conventions` a required check on each public repo, next to its own CI. Two repos needed care:

- **Berean** splits its CI by path, so a required build check would block any pull request that doesn't touch the code. Only the shared check is required there.
- **domestic-ui** had a ruleset I made by hand. Terraform imported it rather than adding a second one, and dropped an always-pass placeholder check it no longer needed.

Tessera is private, and GitHub only runs rulesets on private repos on a paid plan, so it runs the check without requiring it.

## One more rule, for the Raycast Store

In the evening I added checks for a Raycast extension I'm building. Its first Store submission went up with no screenshots, a template description and an unticked checklist. Conventions now checks what a tool can check (manifest, icon size, changelog format, screenshot size), writes the Store pull request body from the manifest and changelog, and has a reusable workflow to publish. Twelve tests pass, five of them new. Screenshots stay a hands-on job.

## What's next

Per-language configs (rustfmt, tsconfig, SwiftLint, .NET analyzers), checks that lockfiles exist and actions are pinned, and shared community health files. Each is its own issue.
