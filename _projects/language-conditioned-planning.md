---
layout: page
title: Language-Conditioned Off-Road Planning
description: Robot-adaptive route planning that grounds mission preferences in semantic terrain and traversal consequences.
img: assets/img/project_previews/language_intent_planner.png
image_alt: Two-stage language-conditioned route-planning framework
importance: 1
category: research
year: 2026
venue: Ongoing research
featured: true
highlight: Initial held-out simulation evaluates mission preferences across eight unseen terrain maps with Jackal and Spot cost models.
contribution: Developed two-stage region-guided planning and terrain grounding conditioned on mission intent and robot traversal consequences.
tags: [Language grounding, Robot adaptation, Off-road navigation]
github:
related_publications: false
---

Natural-language mission preferences should influence a route only where the terrain and the active robot provide a feasible alternative. This project combines semantic region grounding, robot-specific traversal consequences, and corridor-bounded route selection for wheeled and legged robots.

### My contribution

I developed a two-stage region-guided planner and cross-attention grounding that connects mission intent with semantic terrain and robot-specific traversal consequences. The approach separates the reusable terrain representation from the preferences and traversal model used for a particular query.

{% include figure.liquid path="assets/img/project_previews/language_intent_planner.png" title="Language-conditioned robot-adaptive planning framework" class="img-fluid rounded z-depth-1" %}

The architecture separates language values from path consequences: instructions can change without rebuilding the map, while changing the robot swaps the traversal model rather than the terrain representation. A live language model is not required in the per-query planning loop.

### Current focus

- Ground typed mission objectives in semantic terrain regions.
- Generate robot-feasible candidates within a bounded corridor.
- Compare complete routes using language, terrain exposure, and robot consequences.
- Evaluate transfer across map scales and between Clearpath Jackal and Boston Dynamics Spot models.

### Results and evaluation scope

An earlier implementation benchmark reduced search states by **75%** and candidate latency by **20–22% compared with dense search**, while preserving feasibility across the tested maps and robot models. These figures describe search efficiency, not language-understanding accuracy or physical-robot performance.

The current [project evaluation](https://droneslab.github.io/LangaugeIntentPlanner/) tests typed slope, roughness, and traction intents in held-out simulation, using robot-specific cost models trained on simulated traversal data. It covers **eight unseen terrain maps, 90 endpoint-pair clusters, and 1,882 compound cases** with Jackal and Spot models. These are simulation results; free-form language grounding and physical-robot validation remain future work. Compound requests are less reliable, particularly when all requested properties must improve simultaneously.

### Links

- [Project website](https://droneslab.github.io/LangaugeIntentPlanner/)
