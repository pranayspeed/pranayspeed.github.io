---
layout: page
permalink: /publications/
title: Publications
description: Papers on field robotics, 3D reconstruction, and computer vision.
nav: true
nav_order: 2
---

<div class="publication-index research-previews">
  <div class="paper-tools">
    {% include bib_search.liquid %}
    {% include preview_controls.liquid %}
  </div>
  <div id="paper-list" class="paper-list">
    {% bibliography %}
  </div>
</div>
