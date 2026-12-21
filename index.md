---
layout: default
title: Home
permalink: /
redirect_from:
  - /locations
  - /contact
---

<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-text">
      <p class="eyebrow">Automated CPR for bystanders</p>
      <h1>Every second counts.</h1>
      <p class="lead">HeartBridge is developing an automated CPR device for public places. It is designed so that rescuers with no medical training can start chest compressions on a patient while help is on the way.</p>
      <div class="actions">
        <a class="button" href="#contact">Contact us</a>
        <a class="text-link" href="#advantage">How it's different</a>
      </div>
    </div>
    <figure class="hero-media">
      {% assign demo = site.static_files | where: "path", "/assets/video/heartbridge-demo.mp4" | first %}
      {% if demo %}
      <video controls preload="metadata" playsinline poster="{{ '/assets/video/demo-poster.jpg' | relative_url }}">
        <source src="{{ '/assets/video/heartbridge-demo.mp4' | relative_url }}" type="video/mp4">
        Your browser can't play this video.
      </video>
      {% else %}
      <div class="photo photo-placeholder video-placeholder" role="img" aria-label="Demonstration video">
        <span>Demo video<br><small>Upload to /assets/video/heartbridge-demo.mp4</small></span>
      </div>
      {% endif %}
      <figcaption>A HeartBridge prototype being set up on a training manikin.</figcaption>
    </figure>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <p class="eyebrow">Why it matters</p>
    <h2>Cardiac arrest doesn't wait.</h2>
    <div class="stats">
      <div class="stat">
        <p class="stat-figure">350,000+</p>
        <p>cardiac arrests happen outside a hospital in the U.S. each year.<sup><a href="#sources">1</a></sup></p>
      </div>
      <div class="stat">
        <p class="stat-figure">2&ndash;3&times;</p>
        <p>CPR started immediately can double or triple the chance of survival.<sup><a href="#sources">1</a></sup></p>
      </div>
      <div class="stat">
        <p class="stat-figure">1&ndash;2 min</p>
        <p>Compression quality can drop within the first minute or two as rescuers tire.<sup><a href="#sources">2</a></sup></p>
      </div>
    </div>
  </div>
</section>

<section class="section mission">
  <div class="wrap"><div class="mission-inner">
    <p class="eyebrow">Our mission</p>
    <p class="mission-statement">Help bystanders give high-quality CPR, without professional training or physical strength.</p>
    <p>Decades ago, AEDs moved out of ambulances and into airports, gyms and schools. Mechanical CPR hasn't made that move yet. Our goal is to build a device simple enough to sit in the same public places.</p>
  </div></div>
</section>

<section class="section" id="advantage">
  <div class="wrap">
    <p class="eyebrow">The HeartBridge advantage</p>
    <h2>Simplicity, built for the first few minutes.</h2>
    <div class="advantage-grid">
    <div class="features">
      <div class="feature">
        <svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M2 27h28M6 27V11h20v16M16 11v8M12 19h8"/></svg>
        <div>
          <h3>Over-the-top design</h3>
          <p>HeartBridge deploys over the top of the patient's chest, removing the need to slide a backboard underneath them first.</p>
        </div>
      </div>
      <div class="feature">
        <svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 12h5l7-6v20l-7-6H4zM21 11a6 6 0 0 1 0 10M24 7a11 11 0 0 1 0 18"/></svg>
        <div>
          <h3>Guided setup</h3>
          <p>Audio, visual and written prompts walk the rescuers through each step, from deploying the device to positioning it.</p>
        </div>
      </div>
      <div class="feature">
        <svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 10l11-5 11 5v12l-11 5-11-5zM5 10l11 5 11-5M16 15v12"/></svg>
        <div>
          <h3>Compact storage</h3>
          <p>The frame is folded in for storage, but is deployed quickly with the press of a button.</p>
        </div>
      </div>
    </div>
    {% include photo.html src="/assets/images/device-closeup.jpg" alt="Close-up of the HeartBridge prototype, showing its display and handles" label="Device close-up" class="photo-tall" %}
    </div>
  </div>
</section>

<section class="section contact" id="contact">
  <div class="wrap contact-grid">
    <div>
      <h2>Get in touch.</h2>
      <p>Questions, partnerships or press: we'd like to hear from you.</p>
      <a class="button" href="mailto:{{ site.email }}">Contact us</a>
    </div>
    <div class="newsletter">
      <h3>Get updates</h3>
      <p>Occasional news on HeartBridge's progress. Not spam (we promise).</p>
      {% if site.newsletter_action != "" %}
      <form action="{{ site.newsletter_action }}" method="post">
      {% else %}
      <form action="mailto:{{ site.email }}?subject=Newsletter%20signup" method="post" enctype="text/plain">
      {% endif %}
        <label for="email">Email address</label>
        <div class="field">
          <input id="email" name="email" type="email" autocomplete="email" required>
          <button class="button" type="submit">Sign up</button>
        </div>
      </form>
    </div>
  </div>
</section>

<section class="sources" id="sources">
  <div class="wrap">
    <h2>Sources</h2>
    <ol>
      <li>American Heart Association, <a href="https://cpr.heart.org/en/resources/cpr-facts-and-stats">CPR Facts &amp; Stats</a>.</li>
      <li>Hightower D, et al. <a href="https://pubmed.ncbi.nlm.nih.gov/7661418/">Decay in quality of closed-chest compressions over time</a>. Annals of Emergency Medicine, 1995.</li>
    </ol>
  </div>
</section>
