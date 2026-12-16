(function () {
  var $ = function (id) {
    return document.getElementById(id);
  };

  // الأصناف
  UI.loadCategories(function (cats) {
    var box = $("home-cats");
    cats.forEach(function (c, i) {
      var a = document.createElement("a");
      a.className = "cat-tile reveal";
      a.href = "./menu.html?cat=" + encodeURIComponent(c.id);
      a.style.transitionDelay = i * 60 + "ms";
      var catImg = c.image || c.img_url || c.image_url;
      if (catImg) a.style.backgroundImage = 'url("' + catImg + '")';
      var s = document.createElement("span");
      s.textContent = i18n.pick(c, "name");
      a.appendChild(s);
      box.appendChild(a);
    });
  });

  // الأكثر طلباً: المنتجات اللي فيها "popular": true (أول 4)
  UI.loadAll(function (all) {
    var pop = all.filter(function (p) {
      return p.popular === true || p.popular === "true";
    });
    if (!pop.length) pop = all;
    pop.slice(0, 4).forEach(function (p, i) {
      $("home-popular").appendChild(UI.productCard(p, i));
    });
  });

})();
