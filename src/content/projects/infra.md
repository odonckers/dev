---
name: Infrastructure
tagline: All of my personal infrastructure as Terraform, so agents can change it through pull requests and I can audit every change.
icon: rack
status: Running
stack: [terraform, cloudflare, github, github-actions]
layer: foundation
order: 8
source: closed
repos: [odonckers/infra]
---

Every DNS record, repo setting and project site I run lives in one Terraform repo. Agents change it the same way they change code: they open a pull request, CI posts the plan, and I merge. Only CI holds the keys.

That gives me a full history of who changed what and why, and it turns chores that would mean clicking through a dashboard into a diff an agent can write.
