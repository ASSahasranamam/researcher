---
layout: default
permalink: /blog/
---

> #### <span style="color: red"> Website Under construction </span >
> <span style="color: red">Bear with me until I finish this! </span >
</br>

<ul>
  {% for post in site.posts %}
    <li>
      <a href="{{ site.baseurl }}{{ post.url }}">{{ post.title }}</a>
    </li>
  {% endfor %}
</ul>



