---
layout: default
permalink: /blog
title: Blog
description: "Research write-ups and posters from Adithya Sahasranamam: DNA repair, targeted protein degradation and ML for drug design."
---

<div class="blog-list">
  {% for post in site.posts %}
    <article class="blog-post-preview">
      {% comment %} Date first: it is set in the notebook margin beside the title. {% endcomment %}
      <p class="post-meta">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %d, %Y" }}</time>
        {% if post.author %}<span class="meta-sep"> • </span>{{ post.author }}{% endif %}
      </p>
      <h2 class="post-title">
        <a href="{{ site.baseurl }}{{ post.url }}">{{ post.title }}</a>
      </h2>
      {% if post.summary %}
      <div class="post-excerpt">
        {{ post.summary }}
      </div>
      {% elsif post.excerpt %}
      <div class="post-excerpt">
        {{ post.excerpt | strip_html | truncatewords: 50 }}
      </div>
      {% endif %}
      <a href="{{ site.baseurl }}{{ post.url }}" class="read-more">Read more →</a>
    </article>
    {% if forloop.last == false %}
    <hr class="post-separator">
    {% endif %}
  {% endfor %}
</div>



