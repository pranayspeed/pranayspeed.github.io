---
layout: page
title: Projects
permalink: /projects/
description: My work on off-road navigation, 3D perception, and the software that supports them.
nav: true
nav_order: 3
display_categories: [research, systems]
---

<div class="work-index">
  <nav class="work-directory" aria-label="Project categories">
    {% for category in page.display_categories %}
      {% assign category_projects = site.projects | where: "category", category %}
      <a href="#{{ category }}">
        <span>{% if category == 'research' %}Research{% else %}Systems &amp; software{% endif %}</span>
        <span class="directory-count" aria-label="{{ category_projects.size }} projects">{{ category_projects.size }}</span>
      </a>
    {% endfor %}
  </nav>
  <div class="work-sections">
    {% for category in page.display_categories %}
      {% assign category_projects = site.projects | where: "category", category | sort: "importance" %}
      <section class="work-section" aria-labelledby="{{ category }}">
        <h2 id="{{ category }}">{% if category == 'research' %}Research{% else %}Systems &amp; software{% endif %}</h2>
        {% for project in category_projects %}
          {% include projects.liquid %}
        {% endfor %}
      </section>
    {% endfor %}
  </div>
</div>
