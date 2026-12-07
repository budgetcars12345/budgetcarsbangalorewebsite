(function () {
  var m = document.getElementById("certModal"),
    b = document.getElementById("certBody");
  var C = {
    gst: '<h3>GST Registration Certificate</h3><img alt="GST registration certificate of Budget Cars" src="images/gst-certificate.jpg"><p style="font-size:12px;color:#666;margin:10px 0 0">GSTIN 29AKPPN9867R2ZH · Issued 25/01/2023</p>',
    udyam:
      "<h3>Udyam Registration (MSME)</h3><table><tr><td>Enterprise</td><td>BUDGET CARS</td></tr><tr><td>Udyam Number</td><td>UDYAM-KR-03-0200206</td></tr><tr><td>Type</td><td>Micro enterprise · Proprietary</td></tr><tr><td>Activity</td><td>Wholesale and retail sale of used motor vehicles</td></tr><tr><td>Registered on</td><td>28/09/2022</td></tr><tr><td>Business started</td><td>12/09/2018</td></tr><tr><td>Location</td><td>Horamavu, Bengaluru (Urban), Karnataka 560043</td></tr></table>",
  };
  document.querySelectorAll("[data-cert]").forEach(function (x) {
    x.onclick = function () {
      b.innerHTML = C[x.dataset.cert];
      m.classList.add("open");
      m.setAttribute("aria-hidden", "false");
    };
  });
  function close() {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  }
  m.querySelectorAll("[data-x]").forEach(function (x) {
    x.onclick = close;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
})();

var PHONE = "919886526525";
var wa = function (m) {
  return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m);
};
document.getElementById("yr").textContent = new Date().getFullYear();
var HI = "Hello Budget Cars Bangalore, ";
(function () {
  var f = document.querySelector(".footer");
  if (!("IntersectionObserver" in window)) {
    f.classList.add("in");
    return;
  }
  new IntersectionObserver(
    function (es, o) {
      if (es[0].isIntersecting) {
        f.classList.add("in");
        o.disconnect();
      }
    },
    { threshold: 0.15 },
  ).observe(f);
})();
[
  ["fService", "I would like to book a car service."],
  ["fDrive", "I would like to book a test drive."],
  ["fInspect", "I would like to book a vehicle inspection."],
].forEach(function (x) {
  var el = document.getElementById(x[0]);
  if (el) el.href = wa(HI + x[1]);
});
document.getElementById("burger").onclick = function () {
  document.getElementById("mainNav").classList.toggle("show");
};
document.querySelectorAll("#mainNav a").forEach(function (a) {
  a.addEventListener("click", function () {
    document.getElementById("mainNav").classList.remove("show");
  });
});

// scroll-reveal for elements marked class="rv"
(function () {
  document.documentElement.classList.add("js");
  var els = document.querySelectorAll(".rv");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (e) {
      e.classList.add("in");
    });
    return;
  }
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  els.forEach(function (e) {
    io.observe(e);
  });
})();

// scroll effects for About + FAQ pages: progress bar, header shadow, parallax
(function () {
  var page = document.querySelector(".about, .faq-sec");
  if (!page) return;
  var bar = document.createElement("div");
  bar.id = "sbar";
  document.body.appendChild(bar);
  var hd = document.querySelector(".header"),
    wheel = document.querySelector(".ab-wheel"),
    hero = document.getElementById("abHero"),
    ticking = false;
  function upd() {
    var y = window.scrollY,
      max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (hd) hd.classList.toggle("scrolled", y > 40);
    if (hero) hero.style.backgroundPosition = "center " + y * 0.3 + "px";
    document.querySelectorAll(".ab-founder .fphoto").forEach(function (e) {
      var r = e.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight)
        e.style.translate =
          "0 " + (r.top - window.innerHeight / 2) * -0.06 + "px";
    });
    if (wheel) wheel.style.transform = "rotate(" + y * 0.6 + "deg)";
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(upd);
      }
    },
    { passive: true },
  );
  upd();
})();
