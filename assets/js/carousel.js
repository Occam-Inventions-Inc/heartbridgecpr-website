/* Simple slideshow for elements with class "carousel".
   Markup: .carousel > .carousel-track > .slide (one per photo or video)
   Optional: data-autoplay="6000" advances every 6 seconds until someone uses the controls. */
(function () {
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".carousel").forEach(function (carousel) {
    var slides = Array.prototype.slice.call(carousel.querySelectorAll(".slide"));
    if (slides.length < 2) return;

    var current = 0;
    var timer = null;
    var delay = parseInt(carousel.getAttribute("data-autoplay"), 10);
    var label = carousel.getAttribute("aria-label") || "Slides";

    var controls = document.createElement("div");
    controls.className = "carousel-controls";

    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "carousel-arrow";
    prev.setAttribute("aria-label", "Previous");
    prev.innerHTML = "&#8249;";

    var next = document.createElement("button");
    next.type = "button";
    next.className = "carousel-arrow";
    next.setAttribute("aria-label", "Next");
    next.innerHTML = "&#8250;";

    var dots = document.createElement("div");
    dots.className = "carousel-dots";
    var dotButtons = slides.map(function (slide, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", label + ": show " + (i + 1) + " of " + slides.length);
      dot.addEventListener("click", function () { stop(); show(i); });
      dots.appendChild(dot);
      return dot;
    });

    controls.appendChild(prev);
    controls.appendChild(dots);
    controls.appendChild(next);
    carousel.appendChild(controls);

    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (slide, n) {
        var active = n === current;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
        if (!active) {
          var video = slide.querySelector("video");
          if (video && !video.paused) video.pause();
        }
      });
      dotButtons.forEach(function (dot, n) {
        dot.setAttribute("aria-current", n === current ? "true" : "false");
      });
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    prev.addEventListener("click", function () { stop(); show(current - 1); });
    next.addEventListener("click", function () { stop(); show(current + 1); });

    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { stop(); show(current - 1); }
      if (e.key === "ArrowRight") { stop(); show(current + 1); }
    });

    // Stop advancing once a video starts playing
    carousel.querySelectorAll("video").forEach(function (video) {
      video.addEventListener("play", stop);
    });

    if (delay && !reduceMotion) {
      timer = setInterval(function () { show(current + 1); }, delay);
      carousel.addEventListener("mouseenter", function () { if (timer) { clearInterval(timer); timer = "paused"; } });
      carousel.addEventListener("mouseleave", function () {
        if (timer === "paused") timer = setInterval(function () { show(current + 1); }, delay);
      });
    }

    carousel.classList.add("is-ready");
    show(0);
  });
})();
