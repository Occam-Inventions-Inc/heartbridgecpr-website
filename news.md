---
layout: default
title: News
permalink: /news
description: News, articles and events from the HeartBridge team.
---

<section class="page-intro">
  <div class="wrap">
    <p class="eyebrow">News</p>
    <h1>News and updates.</h1>
    <p class="lead">Articles, events and progress from the HeartBridge team.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <ul class="news-list">
      {% assign items = site.data.news | sort: "date" | reverse %}
      {% for item in items %}
      <li class="news-item{% if item.image %} has-image{% endif %}">
        {% if item.image %}<img class="news-image" src="{{ item.image | relative_url }}" alt="" loading="lazy">{% endif %}
        <div>
        <p class="news-meta"><span class="tag">{{ item.type }}</span> {{ item.display_date }} &middot; {{ item.source }}</p>
        <h2>{{ item.title }}</h2>
        <p>{{ item.summary }}</p>
        <p class="news-links">
          {% for link in item.links %}<a href="{{ link.url }}">{{ link.label }}</a>{% endfor %}
        </p>
        </div>
      </li>
      {% endfor %}
    </ul>
  </div>
</section>
