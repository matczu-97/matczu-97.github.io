(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Rotating role line (typing effect). Without JS the first role stays as plain text.
  var typed = document.getElementById("typed");
  var roles = [
    "Real-Time Software Engineer",
    "C++ & Python Developer",
    "Linux Systems Engineer"
  ];

  if (typed && !reduceMotion) {
    var r = 0, c = roles[0].length, deleting = true;
    setTimeout(function tick() {
      var word = roles[r];
      if (deleting) {
        c--;
      } else {
        c++;
      }
      typed.textContent = word.slice(0, c);

      var delay = deleting ? 35 : 70;
      if (!deleting && c === word.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && c === 0) {
        deleting = false;
        r = (r + 1) % roles.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    }, 2200);
  }

  // Scroll reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }
})();
