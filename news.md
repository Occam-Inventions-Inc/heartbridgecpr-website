---
layout: default
carousel: true
title: News
permalink: /news
description: News, articles, and events from the HeartBridge team.
---

<section class="page-intro news-intro">
  <div class="wrap news-intro-grid">
    <div>
      <p class="eyebrow">News</p>
      <h1>Updates</h1>
      <p class="lead">Articles, events, and progress from the HeartBridge team.</p>
    </div>
    <div class="carousel gallery-carousel" data-autoplay="5000" aria-label="Photos from conferences and events" tabindex="0">
      <div class="carousel-track">
        {% for photo in site.data.news_gallery %}
        <figure class="slide">
          <img src="{{ photo.src | relative_url }}" alt="{{ photo.alt | escape }}"{% if photo.focus %} style="object-position: {{ photo.focus }}"{% endif %}{% unless forloop.first %} loading="lazy"{% endunless %}>
          {% if photo.caption %}<figcaption>{{ photo.caption | escape }}</figcaption>{% endif %}
        </figure>
        {% endfor %}
      </div>
    </div>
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
