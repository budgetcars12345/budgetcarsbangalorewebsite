var inr = function (n) {
  return "₹" + n.toLocaleString("en-IN");
};
function carSvg(c, w) {
  c = c || "#bbb";
  return (
    '<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><rect width="400" height="200" fill="#e8eef1"/><rect y="150" width="400" height="50" fill="#cfd8dc"/>' +
    '<path d="M50 140c0-14 8-22 26-26l44-32c8-6 18-8 28-8h74c12 0 22 4 30 12l30 26c26 4 48 8 50 28v12H50z" fill="' +
    c +
    '"/>' +
    '<path d="M128 112l32-24h50v24zM218 88h22c8 0 14 3 20 9l12 15h-54z" fill="#e9f4f9" opacity=".9"/>' +
    '<circle cx="132" cy="150" r="22" fill="#222"/><circle cx="132" cy="150" r="10" fill="#aaa"/>' +
    '<circle cx="290" cy="150" r="22" fill="#222"/><circle cx="290" cy="150" r="10" fill="#aaa"/></svg>'
  );
}

var soldSec = document.getElementById("sold");

document.querySelectorAll("#mainNav a").forEach(function (a) {
  if (
    a.id !== "navSold" &&
    a.getAttribute("href").charAt(0) === "#" &&
    a.getAttribute("href").length > 1
  )
    a.addEventListener("click", function () {
      soldSec.classList.remove("open");
    });
});
(function () {
  var hd = document.querySelector(".header"),
    links = [].slice.call(document.querySelectorAll("#mainNav a"));
  var map = {
    "#home": "home",
    "#buy": "buy",
    "#about": "about",
    "#contact": "contact",
  };
  function onScroll() {
    hd.classList.toggle("scrolled", window.scrollY > 40);
    var y = window.scrollY + 140,
      cur = "#home";
    Object.keys(map).forEach(function (k) {
      var el = document.getElementById(map[k]);
      if (el && el.offsetTop <= y) cur = k;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4)
      cur = "#contact";
    links.forEach(function (a) {
      a.classList.toggle(
        "active",
        a.getAttribute("href") === cur &&
          a.id !== "navSold" &&
          a.id !== "navSell" &&
          a.id !== "navFaq" &&
          !(a.textContent === "Our Channel"),
      );
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
// ---- Fresh Arrivals: the cards are plain HTML in index.html. ----
// This code only adds behaviour (WhatsApp links, arrows, dots, load more).
var SHARE_SVG =
  '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
var PER_PAGE = 8,
  shown = PER_PAGE;
(function () {
  var box = document.getElementById("cards");
  [].forEach.call(box.querySelectorAll(".card"), function (card) {
    var h3 = card.querySelector("h3"),
      pr = card.querySelector(".price");
    var name = h3 ? h3.textContent.trim() : "this car";
    var price = pr
      ? pr.textContent.replace(/^\s*Price\s*:\s*/i, "").trim()
      : "";
    var y = /Year\s*:\s*(\d{4})/.exec(card.textContent);
    var title = (y ? y[1] + " " : "") + name;
    var q = card.querySelector(".quote");
    if (q) {
      q.href = wa(
        HI +
          "I am interested in the " +
          title +
          (price ? " listed at " + price : "") +
          ". Please share more details.",
      );
      q.target = "_blank";
      q.rel = "noopener";
    }
    var ic = card.querySelector(".icons");
    if (ic)
      ic.innerHTML =
        '<a target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="Share" href="' +
        wa(
          "Check out this car at Budget Cars Bangalore: " +
            title +
            (price ? " – " + price : "") +
            ". Call +91 9886526525",
        ) +
        '">' +
        SHARE_SVG +
        "</a>";
    var slider = card.querySelector(".slider"),
      imgs = slider ? slider.querySelectorAll("img") : [];
    if (imgs.length > 1) {
      slider.insertAdjacentHTML(
        "beforeend",
        '<button class="sl-arrow l" data-dir="-1" aria-label="Previous photo">‹</button><button class="sl-arrow r" data-dir="1" aria-label="Next photo">›</button>',
      );
      card.querySelector(".dots").innerHTML = [].map
        .call(imgs, function (_, i) {
          return '<i class="' + (i ? "" : "on") + '" data-i="' + i + '"></i>';
        })
        .join("");
    }
  });
  var more = document.getElementById("loadMore");
  function limit() {
    var cs = box.querySelectorAll(".card");
    [].forEach.call(cs, function (c, i) {
      c.hidden = i >= shown;
    });
    more.parentNode.style.display = cs.length > shown ? "block" : "none";
  }
  more.onclick = function () {
    shown += PER_PAGE;
    limit();
  };
  limit();
})();
var soldCars = Array.isArray(window.SOLD_CARS) ? window.SOLD_CARS : [];

// Photo sliders inside the cards (arrows, dots, swipe)
(function () {
  var box = document.getElementById("cards");
  box.addEventListener("click", function (e) {
    var arrow = e.target.closest(".sl-arrow");
    var dot = e.target.closest(".dots i");
    if (arrow) {
      var s = arrow.parentNode.querySelector(".slides"),
        d = Number(arrow.dataset.dir);
      if (d > 0 && s.scrollLeft + s.clientWidth >= s.scrollWidth - 4)
        s.scrollTo({ left: 0 });
      else if (d < 0 && s.scrollLeft <= 4) s.scrollTo({ left: s.scrollWidth });
      else s.scrollBy({ left: d * s.clientWidth });
    } else if (dot) {
      var sl = dot.closest(".card").querySelector(".slides");
      sl.scrollTo({ left: Number(dot.dataset.i) * sl.clientWidth });
    }
  });
  box.addEventListener(
    "scroll",
    function (e) {
      var s = e.target;
      if (!s.classList || !s.classList.contains("slides")) return;
      var i = Math.round(s.scrollLeft / s.clientWidth);
      var dots = s.closest(".card").querySelectorAll(".dots i");
      for (var k = 0; k < dots.length; k++)
        dots[k].classList.toggle("on", k === i);
    },
    true,
  );
})();

var soldH = soldCars
  .map(function (c) {
    var img = (c.images || [])[0];
    var photo = img
      ? '<img src="' +
        esc(img) +
        '" alt="' +
        esc(carTitle(c)) +
        '" loading="lazy">'
      : carSvg(c.color);
    var sub = [c.transmission, "Original parts", "Genuine papers"]
      .filter(Boolean)
      .join(" · ");
    return (
      '<div class="sold"><div class="so">SOLD OUT</div><h4><span>' +
      esc(c.name) +
      "</span><em>" +
      esc(c.year) +
      '</em></h4><div class="photo">' +
      photo +
      '<span class="ribbon">Used Car Sale</span></div><small>' +
      esc(sub) +
      "</small></div>"
    );
  })
  .join("");
document.getElementById("soldGrid").innerHTML = soldH + soldH;

var customerPhotos = [];
for (var n = 1; n <= 17; n++) {
  customerPhotos.push(
    "images/customers/customer-" + (n < 10 ? "0" : "") + n + ".jpg",
  );
}
document.getElementById("gallery").innerHTML = customerPhotos
  .map(function (src) {
    return (
      '<div class="g"><img src="' +
      src +
      '" alt="Happy customer taking delivery of their car at Budget Cars" loading="lazy"></div>'
    );
  })
  .join("");
(function () {
  var g = document.getElementById("gallery"),
    paused = false;
  function step(d) {
    var w = g.firstElementChild.offsetWidth + 8;
    if (d > 0 && g.scrollLeft + g.clientWidth >= g.scrollWidth - 4)
      g.scrollTo({ left: 0 });
    else if (d < 0 && g.scrollLeft <= 4) g.scrollTo({ left: g.scrollWidth });
    else g.scrollBy({ left: d * w });
  }
  document.getElementById("gNext").onclick = function () {
    step(1);
  };
  document.getElementById("gPrev").onclick = function () {
    step(-1);
  };
  g.parentNode.addEventListener("mouseenter", function () {
    paused = true;
  });
  g.parentNode.addEventListener("mouseleave", function () {
    paused = false;
  });
  setInterval(function () {
    if (!paused && !matchMedia("(prefers-reduced-motion:reduce)").matches)
      step(1);
  }, 3000);
})();
var reviews = [
  [
    "Naga Shree",
    "Local Guide · Edited 3 months ago",
    "Best place to buy second hand cars. Very good response from evryone. Very supportive. They analys our mindset and they suggest us to buy our budget cars here. Very neat clean cars. Reasonable and responsible. They satisfy their customers.",
  ],
  [
    "akshay akshay",
    "3 months ago",
    "I had a very good experience purchasing my Tata Nexon from this showroom. The entire process was smooth, transparent, and handled professionally from start to finish.\n\nThe sales team was very supportive, responsive, and patient in answering all my questions. They provided the required documents and details clearly and made sure the transfer and other formalities were taken care of properly.\n\nI especially appreciate their honesty and cooperation throughout the process. The car was delivered in excellent condition, with all the original items intact, and the overall experience gave me confidence in my purchase.\n\nThank you to the entire team for making the buying experience simple and hassle-free. I would definitely recommend this showroom to anyone looking for a good pre-owned car and a trustworthy buying experience",
  ],
  [
    "Rukmini C",
    "6 months ago",
    "Had good experience friendly staff Excellent service for my Volkswagen polo gt. The staff was friendly, explained everything clearly, and the car feels like new again after repairs.",
  ],
  [
    "Nizam Deen",
    "",
    "Choosing the Maruti Wagonr turned out to be a good decision. The staff made things easy, answered every question patiently, and the process moved along without delays. Great deal, trusted brand, and a well maintained car.",
  ],
  [
    "Vinay Gowda",
    "",
    "My Maruti Swift DZI was delivered quickly, and the whole process felt smooth. Staff explained everything clearly and made me comfortable.",
  ],
  [
    "Arun Kuriakose",
    "",
    "Amazing service and customer support from Mr. Badrinath and other staffs, always helped me with the Car’s quarries and keeping up with timely updates. As I brought a Ford Endeavour 2012 in mint condition, i dont think I’d ever find this good deal anywhere else\n\nMust visit car showroom for the best Pre-owned cars. Thanks to Mr. Nagraj for the best advise too.",
  ],
  [
    "MITHUN",
    "8 months ago",
    "Had good experience in budget cars i purchased Maruti zen it was in very good condition all over staff is very friendly",
  ],
];
function esc(t) {
  return String(t == null ? "" : t)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
var revH = reviews
  .map(function (r) {
    var paras = r[2]
      .split("\n\n")
      .map(function (p) {
        return "<p>" + esc(p) + "</p>";
      })
      .join("");
    return (
      '<div class="rev"><div class="stars" aria-label="5 stars">★★★★★</div><div class="txt">' +
      paras +
      "</div>" +
      (r[2].length > 250
        ? '<a class="more-link" target="_blank" rel="noopener" href="https://share.google/9KzZHTZWU3zcYeh7R">Read more on Google</a>'
        : "") +
      '<div class="who"><span class="av">' +
      esc(r[0].charAt(0).toUpperCase()) +
      "</span><div><b>" +
      esc(r[0]) +
      "</b><small>" +
      esc(r[1] || "Google review") +
      "</small></div></div></div>"
    );
  })
  .join("");
document.getElementById("revTrack").innerHTML = revH + revH;
(function () {
  var els = document.querySelectorAll("[data-to]");
  function run(el) {
    var to = +el.dataset.to,
      t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1600, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString(
        "en-IN",
      );
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          run(e.target);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  els.forEach(function (el) {
    io.observe(el);
  });
})();
