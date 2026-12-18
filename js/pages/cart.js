(function () {
  var $ = function (id) {
    return document.getElementById(id);
  };
  var N = Number((window.CFG || {}).tablesCount) || 12;
  var table = null;
  var box = $("c-items");

  function ar(n) {
    return String(n).replace(/\d/g, function (d) {
      return "٠١٢٣٤٥٦٧٨٩"[d];
    });
  }

  function tables() {
    var t = $("c-tables");
    for (var n = 1; n <= N; n++)
      (function (n) {
        var c = UI.el("button", "table-chip", String(n));
        c.type = "button";
        c.addEventListener("click", function () {
          table = n;
          $("c-err").textContent = "";
          [].forEach.call(t.children, function (x) {
            x.classList.toggle("is-active", x === c);
          });
        });
        t.appendChild(c);
      })(n);
  }

  function render() {
    var list = UI.Cart.list();
    $("c-empty").hidden = list.length > 0;
    $("c-main").hidden = !list.length;
    box.innerHTML = "";
    list.forEach(function (it) {
      var row = UI.el("div", "citem");
      var img = UI.el("img");
      img.src = it.imgUrl || "";
      img.alt = i18n.pick(it, "name");
      img.onerror = function () {
        this.onerror = null;
        this.style.visibility = "hidden";
      };
      var info = UI.el("div", "cinfo");
      var top = UI.el("div", "ctop");
      top.appendChild(UI.el("h3", "", i18n.pick(it, "name")));
      var rm = UI.el("button", "rm", i18n.t("remove"));
      rm.type = "button";
      rm.addEventListener("click", function () {
        UI.Cart.remove(it.key);
        render();
      });
      top.appendChild(rm);
      var bot = UI.el("div", "cbot");
      var q = UI.el("div", "qty");
      var m = UI.el("button", "", "−");
      m.type = "button";
      m.disabled = it.qty <= 1;
      m.addEventListener("click", function () {
        UI.Cart.setQty(it.key, it.qty - 1);
        render();
      });
      var p = UI.el("button", "", "+");
      p.type = "button";
      p.addEventListener("click", function () {
        UI.Cart.setQty(it.key, it.qty + 1);
        render();
      });
      q.appendChild(m);
      q.appendChild(UI.el("span", "", String(it.qty)));
      q.appendChild(p);
      bot.appendChild(q);
      bot.appendChild(UI.el("span", "line", UI.fmt(Math.round(UI.Cart.unit(it) * it.qty)) + " " + i18n.t("sy")));
      info.appendChild(top);
      info.appendChild(bot);
      row.appendChild(img);
      row.appendChild(info);
      box.appendChild(row);
    });
    $("c-total").textContent = i18n.t("total") + ": " + UI.fmt(Math.round(UI.Cart.total())) + " " + i18n.t("sy") + "  (" + UI.Cart.count() + " " + i18n.t("items") + ")";
  }

  /* رسالة واتساب بنفس الشكل المطلوب */
  function message() {
    var L = ["I study ---------الطاولة: " + ar(table) + " ----------"];
    UI.Cart.list().forEach(function (it) {
      L.push("الطلب : " + (it.name_ar || it.name));
      L.push("العدد : " + ar(it.qty));
      L.push("السعر : " + ar(Math.round(UI.Cart.unit(it) * it.qty)));
      L.push("---------------------------");
    });
    L.push("المجموع : " + ar(Math.round(UI.Cart.total())));
    return L.join("\n");
  }

  $("c-send").addEventListener("click", function () {
    if (!table) {
      $("c-err").textContent = i18n.t("tableRequired");
      return;
    }
    window.open(UI.waUrl + "?text=" + encodeURIComponent(message()), "_blank");
  });
  $("c-clear").addEventListener("click", function () {
    if (confirm(i18n.t("confirmClear"))) {
      UI.Cart.clear();
      render();
    }
  });

  tables();
  render();
})();
