(function () {
  var SUPABASE_URL = "https://djopeyqhviwbbjptpnae.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_lABsuD9liuAMAPFmzvUa6w_bI1sy1Oo";

  // دالة فورية التنفيذ لعزل المتغيرات وعدم تلويث النطاق العام
  var CFG = window.CFG || {}; // إعدادات الموقع العامة أو كائن فارغ إذا لم تكن معرفة
  var I = window.i18n; // مرجع لأداة الترجمة وتعدد اللغات
  var K = { favs: "I study_favs", cart: "I study_cart" }; // مفتاح التخزين المحلي للمفضلة
  var BRAND = CFG.brand || "I study"; // اسم العلامة التجارية من الإعدادات أو القيمة الافتراضية

  /* ---------- أدوات ---------- */
  function qa(sel, root) {
    // دالة مساعدة لجلب جميع العناصر المطابقة لمحدد CSS كمصفوفة
    return [].slice.call((root || document).querySelectorAll(sel)); // تحويل NodeList إلى مصفوفة عادية
  }
  function el(tag, cls, text) {
    // دالة مساعدة لإنشاء عنصر HTML مع كلاس ونص اختياري
    var n = document.createElement(tag); // إنشاء العنصر حسب اسم الوسم
    if (cls) n.className = cls; // تعيين الكلاسات إذا تم تمريرها
    if (text !== undefined) n.textContent = text; // تعيين النص إذا تم تمريره
    return n; // إرجاع العنصر الجاهز
  }
  function read(k) {
    // دالة لقراءة مصفوفة من localStorage بأمان
    try {
      var d = JSON.parse(localStorage.getItem(k) || "[]");
      return Array.isArray(d) ? d : [];
    } catch (e) {
      return [];
    }
  }
  function write(k, v) {
    // دالة لحفظ قيمة في localStorage بعد تحويلها لـ JSON
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }
  function fmt(n) {
    // دالة لتنسيق الأرقام بفواصل الآلاف بالإنجليزية
    return Number(n).toLocaleString("en-US");
  }
  function getJSON(url, ok, fail) {
    // دالة لجلب البيانات عبر طلب XMLHttpRequest غير متزامن مع دعم هيدرات Supabase تلقائياً
    var x = new XMLHttpRequest();
    x.open("GET", url, true);

    // إذا كان الطلب متجهاً إلى Supabase نضيف مفاتيح المصادقة
    if (SUPABASE_URL && url.indexOf(SUPABASE_URL) === 0) {
      x.setRequestHeader("apikey", SUPABASE_ANON_KEY);
      x.setRequestHeader("Authorization", "Bearer " + SUPABASE_ANON_KEY);
    }

    x.onload = function () {
      if (x.status >= 200 && x.status < 300) {
        try {
          ok(JSON.parse(x.responseText));
        } catch (e) {
          console.error("Invalid JSON:", url, e);
          fail && fail(e);
        }
      } else {
        console.error("HTTP " + x.status + ":", url, x.responseText);
        fail && fail(x.status);
      }
    };
    x.onerror = function () {
      console.error("Network error:", url);
      fail && fail("network");
    };
    x.send();
  }

  /* ---------- الأصناف والمنتجات من Supabase ---------- */
  var catsCache = null, // كاش لتخزين الأصناف بعد أول تحميل لتجنب إعادة الطلب
    prodCache = {}; // كائن كاش لتخزين منتجات كل صنف حسب معرفه

  function loadCategories(cb) {
    // تحميل الأصناف من جدول categories في Supabase
    if (catsCache) return cb(catsCache);
    var url = SUPABASE_URL + "/rest/v1/categories?select=*&order=id.asc";
    getJSON(
      url,
      function (d) {
        catsCache = Array.isArray(d) ? d : d.categories || [];
        cb(catsCache);
      },
      function () {
        cb([]);
      },
    );
  }

  function extract(d) {
    // دالة لاستخراج مصفوفة المنتجات من أشكال بيانات JSON المختلفة
    if (Array.isArray(d)) return d;
    if (Array.isArray(d.products)) return d.products;
    var f = Object.keys(d)
      .map(function (k) {
        return d[k];
      })
      .filter(Array.isArray)[0];
    return f || [];
  }

  function loadProducts(cat, cb) {
    // تحميل منتجات صنف معين من جدول products في Supabase
    if (prodCache[cat.id]) return cb(prodCache[cat.id]);
    var url = SUPABASE_URL + "/rest/v1/products?category_id=eq." + encodeURIComponent(cat.id) + "&select=*&order=id.asc";
    getJSON(
      url,
      function (d) {
        var list = extract(d).map(function (p) {
          p._cat = cat.id;
          return p;
        });
        prodCache[cat.id] = list;
        cb(list);
      },
      function () {
        cb([]);
      },
    );
  }

  function loadAll(cb) {
    // تحميل جميع المنتجات من جدول products دفعة واحدة
    var url = SUPABASE_URL + "/rest/v1/products?select=*&order=id.asc";
    getJSON(
      url,
      function (d) {
        var list = extract(d).map(function (p) {
          p._cat = p.category_id || p._cat || "";
          return p;
        });
        cb(list);
      },
      function () {
        cb([]);
      },
    );
  }

  /* ---------- الأسعار ---------- */
  function priceInfo(raw, usd) {
    var P = CFG.price || {};
    var d = Number(P.divider) || 1;
    // منتج بالدولار: السعر بالليرة = سعر الدولار × سعر الصرف (usdRate من إعدادات الأدمن)
    if (usd !== null && usd !== undefined && usd !== "" && isFinite(Number(usd))) {
      var now = Math.round(Number(usd) * (Number(CFG.usdRate) || 0) * 100) / 100;
      return { old: now * d, now: now, showOld: d !== 1 && P.showOld !== false };
    }
    var old = Number(raw) || 0;
    return { old: old, now: old / d, showOld: d !== 1 && P.showOld !== false };
  }
  function priceBox(raw, usd) {
    var p = priceInfo(raw, usd),
      box = el("div", "price-box");
    var rows = p.showOld
      ? [
          ["new", p.now, "priceNew"],
          ["old", p.old, "priceOld"],
        ]
      : [["new", p.now, "price"]];
    rows.forEach(function (r) {
      var item = el("div", "price-item price-item--" + r[0]);
      item.appendChild(el("span", "price-label", I.t(r[2])));
      var v = el("span", "price-value", fmt(r[1]));
      v.appendChild(el("span", "price-cur", I.t("sy")));
      item.appendChild(v);
      box.appendChild(item);
    });
    return box;
  }

  /* ---------- المفضلة ---------- */
  var Favs = {
    list: function () {
      return read(K.favs);
    },
    has: function (cat, id) {
      return Favs.list().some(function (f) {
        return f._cat === cat && String(f.id) === String(id);
      });
    },
    toggle: function (p) {
      var l = Favs.list();
      var i = l.findIndex(function (f) {
        return f._cat === p._cat && String(f.id) === String(p.id);
      });
      if (i > -1) {
        l.splice(i, 1);
      } else {
        l.push({
          id: p.id,
          _cat: p._cat,
          name: p.name || "",
          name_ar: p.name_ar || "",
          description: p.description || p.descreption || "",
          description_ar: p.description_ar || p.descreption_ar || "",
          Price: p.Price || p.price || 0,
          price_usd: p.price_usd === undefined ? null : p.price_usd,
          imgUrl: p.imgUrl || p.img_url || (p.images && p.images[0]) || "",
        });
      }
      write(K.favs, l);
      badges();
      return i === -1;
    },
  };

  /* ---------- السلة ---------- */
  var Cart = {
    list: function () {
      return read(K.cart);
    },
    count: function () {
      return Cart.list().reduce(function (a, i) {
        return a + i.qty;
      }, 0);
    },
    unit: function (i) {
      return priceInfo(i.Price, i.price_usd).now;
    },
    total: function () {
      return Cart.list().reduce(function (a, i) {
        return a + Cart.unit(i) * i.qty;
      }, 0);
    },
    add: function (p, qty) {
      var l = Cart.list(),
        key = p._cat + "_" + p.id;
      var f = l.filter(function (x) {
        return x.key === key;
      })[0];
      if (f) f.qty += qty || 1;
      else
        l.push({
          key: key,
          id: p.id,
          _cat: p._cat,
          name: p.name || "",
          name_ar: p.name_ar || "",
          Price: p.Price || p.price || 0,
          price_usd: p.price_usd === undefined ? null : p.price_usd,
          imgUrl: p.imgUrl || p.img_url || (p.images && p.images[0]) || "",
          qty: qty || 1,
        });
      write(K.cart, l);
      badges();
    },
    setQty: function (key, q) {
      var l = Cart.list();
      l.forEach(function (x) {
        if (x.key === key) x.qty = Math.max(1, q);
      });
      write(K.cart, l);
      badges();
    },
    remove: function (key) {
      write(
        K.cart,
        Cart.list().filter(function (x) {
          return x.key !== key;
        }),
      );
      badges();
    },
    clear: function () {
      write(K.cart, []);
      badges();
    },
  };

  var toastT;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) {
      t = el("div", "toast");
      t.id = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () {
      t.classList.remove("show");
    }, 1800);
  }

  function badges() {
    var c = Cart.count();
    qa("[data-cart-count]").forEach(function (n) {
      n.textContent = c;
      n.style.display = c ? "" : "none";
    });
    var f = Favs.list().length;
    qa("[data-fav-count]").forEach(function (n) {
      n.textContent = f;
      n.style.display = f ? "" : "none";
    });
  }

  /* ---------- كرت المنتج ---------- */
  function heart(p, onChange) {
    var b = el("button", "heart-btn");
    b.type = "button";
    function paint() {
      var on = Favs.has(p._cat, p.id);
      b.classList.toggle("is-fav", on);
      b.innerHTML = '<i class="' + (on ? "fa-solid" : "fa-regular") + ' fa-heart"></i>';
      b.setAttribute("aria-label", I.t(on ? "removeFav" : "addFav"));
    }
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      e.preventDefault();
      Favs.toggle(p);
      paint();
      if (onChange) onChange();
    });
    paint();
    return b;
  }

  function productCard(p, idx, onFavChange) {
    var card = el("article", "pcard reveal");
    card.style.transitionDelay = Math.min(idx || 0, 8) * 40 + "ms";

    var imgWrap = el("div", "pimg");
    var img = el("img");
    img.src = p.imgUrl || p.img_url || (p.images && p.images[0]) || "";
    img.alt = I.pick(p, "name");
    img.loading = "lazy";
    img.onerror = function () {
      this.onerror = null;
      this.src = "../images/logo.jpg";
    };
    imgWrap.appendChild(img);
    var add = el("button", "add-btn");
    add.type = "button";
    add.innerHTML = '<i class="fa-solid fa-plus"></i>';
    add.setAttribute("aria-label", I.t("addToOrder"));
    add.addEventListener("click", function (e) {
      e.stopPropagation();
      Cart.add(p, 1);
      toast(I.t("added", { qty: 1, name: I.pick(p, "name") }));
    });
    imgWrap.appendChild(add);

    var body = el("div", "pbody");
    body.appendChild(el("h3", "", I.pick(p, "name")));
    body.appendChild(el("p", "", I.pick(p, "description") || I.pick(p, "descreption") || ""));
    body.appendChild(priceBox(p.Price || p.price, p.price_usd));

    card.appendChild(imgWrap);
    card.appendChild(body);
    card.appendChild(heart(p, onFavChange));
    card.addEventListener("click", function () {
      location.href = "./product.html?category=" + encodeURIComponent(p._cat) + "&id=" + encodeURIComponent(p.id);
    });
    return card;
  }

  /* ---------- روابط من الإعدادات ---------- */
  var WA = "https://wa.me/" + (CFG.whatsappNumber || "");
  var MAP = CFG.map || {};
  var MAPS_URL = MAP.url || "https://www.google.com/maps/search/?api=1&query=" + MAP.lat + "," + MAP.lng;
  var EMBED = "https://maps.google.com/maps?q=" + MAP.lat + "," + MAP.lng + "&z=16&output=embed&hl=" + I.lang;

  function bindLinks() {
    qa("[data-wa]").forEach(function (a) {
      a.href = WA;
      a.target = "_blank";
      a.rel = "noopener";
    });
    qa("[data-insta]").forEach(function (a) {
      a.href = CFG.instagramUrl || "#";
      a.target = "_blank";
      a.rel = "noopener";
    });
    qa("[data-hours]").forEach(function (n) {
      var H = CFG.openingHours || {};
      n.textContent = (H.open || "08:00") + " - " + (H.close || "00:00");
    });
    qa("[data-fb]").forEach(function (a) {
      var u = CFG.facebookUrl || CFG.messengerUrl;
      if (!u) {
        a.style.display = "none";
        return;
      }
      a.href = u;
      a.target = "_blank";
      a.rel = "noopener";
    });
    qa("[data-messenger]").forEach(function (a) {
      if (!CFG.messengerUrl) {
        a.style.display = "none";
        return;
      }
      a.href = CFG.messengerUrl;
      a.target = "_blank";
      a.rel = "noopener";
    });
    qa("[data-maps]").forEach(function (a) {
      a.href = MAPS_URL;
      a.target = "_blank";
      a.rel = "noopener";
    });
    qa("[data-map-embed]").forEach(function (f) {
      f.setAttribute("data-src", EMBED);
      if (!f.hasAttribute("data-lazy")) f.src = EMBED;
    });
    qa("[data-cfg]").forEach(function (n) {
      n.textContent = I.cfgText(CFG[n.getAttribute("data-cfg")]);
    });
  }

  /* ---------- الهيدر ---------- */
  var PAGE = location.pathname.split("/").pop() || "index.html";
  function cur(href) {
    return href === PAGE ? " is-current" : "";
  }

  function brandMarkHtml() {
    var m = window.LOGO ? window.LOGO.mark("h" + Math.random().toString(36).slice(2, 6)) : "";
    return m + '<span class="brand-name"><i>I </i>study</span>';
  }
  var CARTLINK = '<a class="btn-ico nav-cart@" href="./cart.html" data-i18n-aria="order"><i class="fa-solid fa-cart-shopping"></i><span class="badge" data-cart-count>0</span></a>';

  function buildHeader() {
    var h = document.getElementById("site-header");
    if (!h) return;
    var links = [
      ["index.html", "home"],
      ["menu.html", "menu"],
      ["events.html", "events"],
      ["visit.html", "location"],
      ["contact.html", "contact"],
    ];
    h.className = "site-header";
    h.innerHTML =
      '<div class="wrap bar"><a class="brand" href="./index.html">' +
      brandMarkHtml() +
      "</a>" +
      '<nav class="links">' +
      links
        .map(function (l) {
          return '<a class="' + cur(l[0]).trim() + '" href="./' + l[0] + '" data-i18n="' + l[1] + '"></a>';
        })
        .join("") +
      CARTLINK.replace("@", " in-links") +
      "</nav>" +
      '<div class="actions">' +
      '<button type="button" class="btn-ico lang-pill" data-lang-toggle aria-label="Language"><span data-lang-cur></span><i class="fa-solid fa-chevron-down"></i></button>' +
      '<a class="btn-ico" href="./favorites.html" data-i18n-aria="favorites"><i class="fa-regular fa-heart"></i><span class="badge" data-fav-count>0</span></a>' +
      CARTLINK.replace("@", " in-actions") +
      '<button type="button" class="btn-ico" data-open-drawer data-i18n-aria="openMenu"><i class="fa-solid fa-bars"></i></button></div></div>';
  }

  /* ---------- القائمة الجانبية ---------- */
  function buildDrawer() {
    var nav = [
      ["index.html", "fa-house", "home"],
      ["menu.html", "fa-utensils", "menu"],
      ["events.html", "fa-calendar-days", "events"],
      ["visit.html", "fa-location-dot", "location"],
      ["contact.html", "fa-headset", "contact"],
      ["book.html", "fa-calendar-check", "book"],
      ["favorites.html", "fa-heart", "favorites", "data-fav-count"],
      ["cart.html", "fa-cart-shopping", "order", "data-cart-count"],
    ];
    var navHtml = nav
      .map(function (n) {
        var badge = n[3] ? '<span class="badge" ' + n[3] + ">0</span>" : "";
        return '<a class="d-link' + cur(n[0]) + '" href="./' + n[0] + '"><i class="fa-solid ' + n[1] + '"></i><span data-i18n="' + n[2] + '"></span>' + badge + "</a>";
      })
      .join("");
    var wrap = el("div");
    wrap.innerHTML = '<div class="overlay" id="overlay"></div><aside class="drawer" id="drawer" aria-hidden="true">' + '<div class="d-head"><a class="brand" href="./index.html">' + brandMarkHtml() + "</a>" + '<button type="button" class="btn-ico" id="drawer-close" data-i18n-aria="close"><i class="fa-solid fa-xmark"></i></button></div>' + '<div class="d-sec">' + navHtml + "</div>" + '<div class="d-social"><a data-wa href="#" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a><a data-insta href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a><a data-fb href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a></div>' + '<div class="d-end"></div></aside>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  }

  function wireDrawer() {
    var overlay = document.getElementById("overlay"),
      drawer = document.getElementById("drawer");
    function open() {
      overlay.classList.add("open");
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function close() {
      overlay.classList.remove("open");
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    qa("[data-open-drawer]").forEach(function (b) {
      b.addEventListener("click", open);
    });
    overlay.addEventListener("click", close);
    document.getElementById("drawer-close").addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- الفوتر (بدون خريطة، بدون تيك توك) ---------- */
  function buildFooter() {
    var f = document.getElementById("site-footer");
    if (!f) return;
    f.className = "site-footer";
    var q = [
      ["index.html", "home"],
      ["menu.html", "menu"],
      ["events.html", "events"],
      ["visit.html", "location"],
      ["contact.html", "contact"],
      ["book.html", "book"],
    ];
    var logo = window.LOGO ? window.LOGO.full("f" + Math.random().toString(36).slice(2, 6)) : "";
    var cup = '<svg class="foot-cup" viewBox="0 0 120 110" aria-hidden="true"><path d="M44 8c-6 8 6 12 0 22M60 4c-6 8 6 12 0 22" fill="none" stroke="#14285c" stroke-width="3" stroke-linecap="round"/><path d="M20 44h72v22a34 34 0 0 1-34 34h-4a34 34 0 0 1-34-34z" fill="#14285c"/><path d="M92 50h8a12 12 0 0 1 0 24h-10" fill="none" stroke="#14285c" stroke-width="6"/><ellipse cx="56" cy="44" rx="36" ry="6" fill="#e8b24a"/><ellipse cx="56" cy="106" rx="50" ry="4" fill="#e8b24a"/></svg>';
    f.innerHTML =
      '<div class="wrap foot">' +
      '<div class="foot-logo"><div class="foot-logo-bg">' +
      // ضع مسار الصورة هنا داخل src بدل المسار الوهمي
      '<img src="../images/logo.jpg" alt="Logo" class="foot-logo-img" />' +
      "</div></div>" +
      '<div class="foot-col"><h4 data-i18n="quickLinks"></h4><div class="foot-links">' +
      q
        .map(function (l) {
          return '<a href="./' + l[0] + '" data-i18n="' + l[1] + '"></a>';
        })
        .join("") +
      "</div></div>" +
      '<div class="foot-col"><h4 data-i18n="followUs"></h4><div class="foot-icons">' +
      '<a data-insta href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>' +
      '<a data-wa href="#" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
      '<a data-fb href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a></div></div>' +
      '<div class="foot-quote"><p data-i18n="goodMood"></p>' +
      cup +
      "</div></div>";
  }

  /* ---------- ظهور ناعم ---------- */
  var io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (es) {
            es.forEach(function (e) {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
              }
            });
          },
          { threshold: 0.08 },
        )
      : null;
  function watch() {
    qa(".reveal:not(.in)").forEach(function (n) {
      if (io) io.observe(n);
      else n.classList.add("in");
    });
  }

  /* ---------- تشغيل ---------- */
  window.UI = {
    qa: qa,
    el: el,
    fmt: fmt,
    getJSON: getJSON,
    loadCategories: loadCategories,
    loadProducts: loadProducts,
    loadAll: loadAll,
    priceInfo: priceInfo,
    priceBox: priceBox,
    productCard: productCard,
    Favs: Favs,
    Cart: Cart,
    toast: toast,
    refreshBadges: badges,
    waUrl: WA,
    brand: BRAND,
  };

  buildHeader();
  buildDrawer();
  buildFooter();
  bindLinks();
  I.apply(document);
  wireDrawer();
  qa("[data-lang-toggle]").forEach(function (b) {
    b.addEventListener("click", I.toggle);
  });
  qa("[data-lang-cur]").forEach(function (n) {
    n.textContent = I.lang.toUpperCase();
  });
  qa("[data-set-lang]").forEach(function (b) {
    var l = b.getAttribute("data-set-lang");
    b.classList.toggle("on", l === I.lang);
    b.addEventListener("click", function () {
      if (l !== I.lang) I.set(l);
    });
  });
  badges();
  watch();
  new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
})();
