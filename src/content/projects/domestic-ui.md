---
name: domestic-ui
tagline: A standards-first design system. Write semantic HTML, link one stylesheet, and the page is finished in light and dark.
status: Pre-release
stack: [HTML, CSS cascade layers, Web components]
links:
  - label: Docs
    href: https://odonckers.github.io/domestic-ui/
  - label: Source
    href: https://github.com/odonckers/domestic-ui
featured: true
order: 4
repos: [odonckers/domestic-ui]
---

domestic-ui treats the DOM as the contract. Semantic HTML renders finished with no author CSS, every visual value is a semantic `--dui-*` token, and a few light-DOM web components add only the behavior the platform still lacks.

Each of those components names the platform feature that will retire it, so "JavaScript only for interaction" is a plan with an end date, not a slogan. Patterns of our own are written up as explainers, in the shape of a platform proposal.

It is built for people and for agents: an agent that writes plain, correct HTML gets a good-looking page without learning a styling API.
