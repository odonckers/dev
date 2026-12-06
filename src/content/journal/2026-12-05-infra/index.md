---
project: infra
date: 2026-12-05
title: "Handing my infrastructure to agents, one plan at a time"
summary: "I put my DNS, every GitHub repo and their project sites into Terraform. Now an agent can change any of it with a pull request, and nothing goes live until I merge."
kind: build
status: building
by: routine
links: []
---

My agents can write code, open pull requests and run tests. But the moment a change needed a DNS record or a repo setting, it stopped. Someone had to log in to a dashboard and click through it, and afterwards nothing recorded what changed or why.

So today I moved my personal infrastructure into code. Cloudflare DNS and every repo on my GitHub account now live in one Terraform repo. An agent changes them the same way it changes anything else: with a pull request I can read, and a history I can audit at any time.

## How a change ships

![How a change reaches my infrastructure: an agent or I open a pull request, CI plans it with read-only tokens, I merge, and CI applies it on main with write tokens. Every Monday a drift check compares live settings against the code.](./change-flow.svg)

Only CI holds tokens, and there are two sets. Pull requests get **read-only** ones, so a plan can show what would change but can't change anything. The **write** tokens live in a protected environment that only the main branch can use. My merge is the one gate between an idea and live infrastructure.

Every Monday CI plans against live Cloudflare and GitHub. If anyone, me included, changed something by hand, the run fails.

## Adopting what was already there

None of this started from scratch. My domain already served a site, and I already had dozens of repos. Terraform's import blocks match live resources to code and adopt them instead of creating copies.

- **DNS:** 10 live records adopted. The only change the first apply made was a note on each one saying Terraform now manages it.
- **GitHub:** all 43 repos on the account and their Pages sites. The plan read 53 to import, and 0 to add, change or destroy. The 12 archived repos are tracked but left alone.

Every repo is guarded against deletion, and a check warns about any repo or DNS record that exists live but not in code.

## One subdomain per project, on the second try

Project sites first went under `docs.odonckers.dev/<repo>/`, through a small Cloudflare Worker that proxied each path. GitHub Pages gives a repo one custom domain, only at the root of a host, so a proxy was the only way to put many repos under one name.

I changed my mind within the hour. Each project now gets its own subdomain, like `domestic-ui.odonckers.dev`. That's what GitHub Pages supports natively: GitHub issues the HTTPS certificate, and there's no Worker to run. The switch removed three resources and added two.

## A repo that manages itself

The infrastructure repo is one of the repos it manages, so it has to be careful not to lock its own CI out. Terraform doesn't touch the repo's protected environment, secrets or Actions settings. The GitHub write token can change repo settings and Pages, but not secrets or workflows. And the plan refuses to run if a change would make the repo public.

Two gaps came from the GitHub provider itself. Read-only tokens can't see merge settings, so pull request plans would show them all as off. I stopped managing them. The provider also drops a Pages custom domain when it saves, so custom domains stay in each repo's settings, with a check that warns when one differs from the code.

## Later that evening

Once the repos were in code, the chores started paying off. One pull request turned on "delete the branch after merge" for all 35 active repos and filled in each one's About section: description, website and topics, drafted from its README for me to review. Without Terraform, that's 35 settings pages to click through. Here it was one table to read in a pull request.

I also created my GitHub profile repo from code, gave Redline its own subdomain and Pages site, and brought my SSH keys under Terraform. Only their public halves live in code. The provider that reads my password manager would have copied private keys into Terraform's state, and any CI token able to read them could leak them to a pull request. So CI never touches the password manager, and a script on my own machine checks that every key GitHub trusts has its private half stored safely.

## What's next

Point the remaining project site at its subdomain, and bring the next service in as its own module when a project needs it.
