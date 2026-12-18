/* I study: اللوغو (طبقات: light / book / lamp / wordmark) + شاشة البداية المتحركة */
(function () {
  var NAVY = "#14285c",
    GOLD = "#ffaa00";

  function svg(mode, uid, standalone) {
    var vb = mode === "mark" ? "40 80 320 270" : "0 0 400 450";
    var pg = "M200 322C165 302 108 298 62 310L62 240C108 228 165 232 200 254Z";
    var lines = '<path d="M80 262C112 256 150 258 182 272M80 280C112 274 150 276 182 290M80 298C108 293 140 294 170 304" fill="none" stroke="#b7c0da" stroke-width="2.5" stroke-linecap="round"/>';
    var page = '<path d="' + pg + '" fill="#fffdf7" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/>' + lines;
    var out =
      "<svg" +
      (standalone ? ' xmlns="http://www.w3.org/2000/svg"' : "") +
      ' class="logo logo-' +
      mode +
      '" viewBox="' +
      vb +
      '" role="img" aria-label="I study">' +
      '<defs><linearGradient id="' +
      uid +
      'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc94d" stop-opacity=".8"/><stop offset="1" stop-color="#ffc94d" stop-opacity="0"/></linearGradient></defs>' +
      /* 1) الضوء */
      '<g id="light" class="l-light"><polygon points="228,143 256,143 322,262 126,262" fill="url(#' +
      uid +
      'g)"/></g>' +
      /* 2) الكتاب */
      '<g id="book" class="l-book"><path class="l-cover" d="M46 236L46 326C104 313 160 316 200 340C240 316 296 313 354 326L354 236L338 238L338 312C290 302 240 306 200 326C160 306 110 302 62 312L62 238Z" fill="' +
      NAVY +
      '"/>' +
      '<g class="l-pg">' +
      page +
      "</g>" +
      '<g transform="translate(400 0) scale(-1 1)"><g class="l-pg">' +
      page +
      "</g></g></g>" +
      /* 3) اللمبة */
      '<g id="lamp" class="l-lamp"><ellipse cx="305" cy="244" rx="22" ry="6" fill="' +
      NAVY +
      '"/>' +
      '<path d="M305 240L305 200L262 140" stroke="' +
      NAVY +
      '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="305" cy="200" r="6" fill="' +
      GOLD +
      '"/>' +
      '<g transform="translate(250 128) rotate(35)"><path d="M-27 12Q-27 -26 0 -26Q27 -26 27 12Z" fill="' +
      NAVY +
      '"/><rect x="-27" y="10" width="54" height="5" rx="2.5" fill="' +
      GOLD +
      '"/><circle class="l-bulb" cx="0" cy="19" r="6" fill="#ffd36b"/></g></g>';
    if (mode === "full")
      /* 4) الكلمة */
      out += '<g id="wordmark" class="l-word"><text x="200" y="404" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="86" font-weight="700">' + '<tspan class="ch" fill="' + GOLD + '">I</tspan><tspan class="ch w" fill="' + NAVY + '">s</tspan><tspan class="ch w" fill="' + NAVY + '">t</tspan><tspan class="ch w" fill="' + NAVY + '">u</tspan><tspan class="ch w" fill="' + NAVY + '">d</tspan><tspan class="ch w" fill="' + NAVY + '">y</tspan></text>' + '<text class="l-tag" x="200" y="436" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-size="13" letter-spacing="5" fill="#8a94b5">FOCUS · LEARN · ACHIEVE</text></g>';
    return out + "</svg>";
  }

  var LOGO = {
    full: function (uid) {
      return svg("full", uid || "a");
    },
    mark: function (uid) {
      return svg("mark", uid || "b");
    },
    file: function () {
      return svg("full", "s", true);
    },
  };
  if (typeof window !== "undefined") window.LOGO = LOGO;
  if (typeof module !== "undefined") module.exports = LOGO;
  if (typeof document === "undefined" || !document.body) return;

  /* ===== شاشة البداية: الكتاب يفتح ← اللمبة ← الضوء ← الكلمات ===== */
  try {
    if (sessionStorage.getItem("I study_splash")) return;
    sessionStorage.setItem("I study_splash", "1");
  } catch (e) {}

  var css = "#splash{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:#fbf6ea;transition:opacity .7s ease}" + "#splash.out{opacity:0;pointer-events:none}" + "#splash svg{width:min(78vw,340px);height:auto;overflow:visible}" + "#splash .l-cover{opacity:0;animation:sp-fade .5s .05s forwards}" + "#splash .l-pg{transform-box:view-box;transform-origin:200px 280px;transform:scaleX(.03);opacity:0;animation:sp-open 1s .1s cubic-bezier(.2,.8,.2,1) forwards}" + "#splash .l-lamp{opacity:0;transform:translateY(-26px);animation:sp-drop .7s 1.1s ease-out forwards}" + "#splash .l-light{opacity:0;animation:sp-fade .9s 1.8s forwards}" + "#splash .l-bulb{animation:sp-glow 1.4s 1.8s ease-in-out infinite alternate}" + "#splash .ch{fill-opacity:0;animation:sp-fade .45s forwards}" + "#splash .ch:nth-child(1){animation-delay:2.4s}#splash .ch:nth-child(2){animation-delay:2.55s}#splash .ch:nth-child(3){animation-delay:2.7s}#splash .ch:nth-child(4){animation-delay:2.85s}#splash .ch:nth-child(5){animation-delay:3s}#splash .ch:nth-child(6){animation-delay:3.15s}" + "#splash .l-tag{opacity:0;animation:sp-fade .6s 3.4s forwards}" + "@keyframes sp-open{0%{opacity:0}8%{opacity:1}100%{opacity:1;transform:scaleX(1)}}" + "@keyframes sp-drop{to{opacity:1;transform:none}}" + "@keyframes sp-fade{to{opacity:1;fill-opacity:1}}" + "@keyframes sp-glow{from{fill:#ffd36b}to{fill:#fff3b0}}" + "@media (prefers-reduced-motion:reduce){#splash *{animation-duration:.01s!important;animation-delay:0s!important}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var sp = document.createElement("div");
  sp.id = "splash";
  sp.innerHTML = LOGO.full("sp");
  document.body.appendChild(sp);
  document.body.style.overflow = "hidden";

  var done = false;
  function end() {
    if (done) return;
    done = true;
    sp.classList.add("out");
    document.body.style.overflow = "";
    setTimeout(function () {
      sp.remove();
    }, 800);
  }
  sp.addEventListener("click", end);
  setTimeout(end, 4300);
})();
