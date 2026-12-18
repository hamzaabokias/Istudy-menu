(function () {
  var CFG = window.CFG || {};
  var KEY = "I study_lang";

  var dict = {
    en: {
      home: "Home",
      heroName: "I study Café",
      heroTag: "Focus calmly, execute powerfully",
      exploreMore: "Explore More",
      quickLinks: "Quick Links",
      facebook: "Facebook",
      tableN: "Table {n}",
      errTable: "Please choose a table.",
      bookPick: "Choose a table",
      cartAdded: "Added to your order",
      eventsSub: "More than a café .. a place for events",
      visitHours: "Opening hours",
      goodMood: "Focus calmly, execute powerfully",
      menu: "Menu",
      location: "Location",
      contact: "Contact",
      order: "Order",
      events: "Events",
      book: "Book a table",
      favorites: "Favorites",
      openMenu: "Open menu",
      close: "Close",
      explore: "Explore",
      contactUs: "Contact us",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      messenger: "Messenger",
      ourLocation: "Our location",
      openInMaps: "Open in Maps",
      backHome: "Home",
      backMenu: "Menu",

      exploreMenu: "Explore the menu",
      exploreCats: "Explore our menu",
      mostLoved: "Most loved",
      viewAll: "View all",
      visitUs: "Visit us",

      menuTitle: "Our Menu",
      menuSub: "Taste the Knowledge",
      all: "All",
      noItems: "No items here yet.",
      addToOrder: "Add to order",
      added: "Added {qty} × {name} to your order",
      price: "Price",
      priceNew: "New",
      priceOld: "Old",
      sy: "S.Y",
      addFav: "Add to favorites",
      removeFav: "Remove from favorites",
      notFound: "Product not found",

      cartTitle: "Your Order",
      items: "items",
      total: "Total",
      cartEmptyTitle: "Your order is empty",
      cartEmptyText: "Add some tasty drinks and desserts first.",
      browseMenu: "Browse menu",
      chooseTable: "Choose your table",
      tableRequired: "Please choose a table first.",
      orderWhatsapp: "Order via WhatsApp",
      clearCart: "Clear order",
      remove: "Remove",
      confirmClear: "Clear all items?",

      bookTitle: "Book a Table",
      bookSub: "We'd love to host you",
      bookName: "Your name",
      bookNamePh: "e.g. Ahmad",
      bookGuests: "Number of guests",
      bookDate: "Date",
      bookTime: "Time",
      bookNotes: "Notes (optional)",
      bookNotesPh: "Birthday, window seat, ...",
      bookSend: "Book via WhatsApp",
      errName: "Please enter your name.",
      errDate: "Please choose a date.",
      errTime: "Please choose a time.",
      errHours: "That time is outside our opening hours.",
      errPast: "This time has already passed.",

      contactTitle: "Contact Us",
      contactSub: "Have a question? Reach out!",
      yourName: "Your name",
      yourMessage: "Your message",
      sendMessage: "Send message",
      chatWhatsapp: "Chat on WhatsApp",
      followUs: "Follow us",
      errMessage: "Please write a message.",

      visitTitle: "Visit Us",
      visitSub: "We'd love to see you.",
      address: "Address",
      hours: "Opening hours",
      getDirections: "Get directions",

      eventsTitle: "Events",
      eventsEmptyTitle: "No events right now",
      eventsEmptyText: "We're planning something special. Check back soon!",
      favTitle: "Favorites",
      favEmptyTitle: "No favorites yet",
      favEmptyText: "Tap the heart on any item to save it here.",

      footerDesc: "Crafted coffee & warm moments every single day.",
      footerTags: "I study • TARTUS, SYRIA • FOCUS • LEARN • ACHIEVE",
      footerCopy: "© 2026 I study Café. All rights reserved.",
    },
    ar: {
      home: "الرئيسية",
      heroName: "I study Café",
      heroTag: "ركّز بهدوء وأنجز بقوة",
      exploreMore: "اكتشف المزيد",
      quickLinks: "روابط سريعة",
      facebook: "فيسبوك",
      tableN: "طاولة {n}",
      errTable: "اختر طاولة لو سمحت.",
      bookPick: "اختر طاولة",
      cartAdded: "تمت الإضافة للطلب",
      eventsSub: "أكتر من مقهى .. مكان للفعاليات",
      visitHours: "ساعات الدوام",
      goodMood: "ركّز بهدوء وأنجز بقوة",
      menu: "القائمة",
      location: "الموقع",
      contact: "تواصل معنا",
      order: "الطلب",
      events: "الفعاليات",
      book: "احجز طاولة",
      favorites: "المفضلة",
      openMenu: "فتح القائمة",
      close: "إغلاق",
      explore: "استكشف",
      contactUs: "تواصل معنا",
      whatsapp: "واتساب",
      instagram: "إنستغرام",
      messenger: "ماسنجر",
      ourLocation: "موقعنا",
      openInMaps: "افتح في الخرائط",
      backHome: "الرئيسية",
      backMenu: "القائمة",

      exploreMenu: "استكشف القائمة",
      exploreCats: "استكشف قائمتنا",
      mostLoved: "الأكثر طلباً",
      viewAll: "عرض الكل",
      visitUs: "زورونا",

      menuTitle: "قائمتنا",
      menuSub: "تذوّق المعرفة",
      all: "الكل",
      noItems: "ما في منتجات هون لسا.",
      addToOrder: "أضف للطلب",
      added: "تمت إضافة {qty} × {name} للطلب",
      price: "السعر",
      priceNew: "جديد",
      priceOld: "قديم",
      sy: "ل.س",
      addFav: "أضف للمفضلة",
      removeFav: "احذف من المفضلة",
      notFound: "المنتج غير موجود",

      cartTitle: "طلبك",
      items: "منتجات",
      total: "المجموع",
      cartEmptyTitle: "طلبك فاضي",
      cartEmptyText: "ضيف مشروبات وحلويات لذيذة أول.",
      browseMenu: "تصفح القائمة",
      chooseTable: "اختر طاولتك",
      tableRequired: "لازم تختار طاولة أول.",
      orderWhatsapp: "اطلب عبر واتساب",
      clearCart: "تفريغ الطلب",
      remove: "حذف",
      confirmClear: "تفريغ كل المنتجات؟",

      bookTitle: "احجز طاولة",
      bookSub: "نتشرف باستضافتك",
      bookName: "الاسم",
      bookNamePh: "مثال: أحمد",
      bookGuests: "عدد الأشخاص",
      bookDate: "التاريخ",
      bookTime: "الساعة",
      bookNotes: "ملاحظات (اختياري)",
      bookNotesPh: "عيد ميلاد، جنب الشباك، ...",
      bookSend: "احجز عبر واتساب",
      errName: "اكتب اسمك لو سمحت.",
      errDate: "اختر التاريخ.",
      errTime: "اختر الساعة.",
      errHours: "هالوقت خارج ساعات الدوام.",
      errPast: "هالوقت مضى.",

      contactTitle: "تواصل معنا",
      contactSub: "عندك سؤال؟ راسلنا!",
      yourName: "اسمك",
      yourMessage: "رسالتك",
      sendMessage: "إرسال الرسالة",
      chatWhatsapp: "راسلنا على واتساب",
      followUs: "تابعنا",
      errMessage: "اكتب رسالتك لو سمحت.",

      visitTitle: "زورونا",
      visitSub: "منحب نشوفك عنا.",
      address: "العنوان",
      hours: "ساعات الدوام",
      getDirections: "الاتجاهات",

      eventsTitle: "الفعاليات",
      eventsEmptyTitle: "ما في فعاليات حالياً",
      eventsEmptyText: "عم نجهّز شي مميز. ترقّبونا قريباً!",
      favTitle: "المفضلة",
      favEmptyTitle: "ما في مفضلة لسا",
      favEmptyText: "اضغط على القلب بأي منتج لتحفظه هون.",

      footerDesc: "قهوة مختصة ولحظات دافئة كل يوم.",
      footerTags: "I study • طرطوس، سوريا • FOCUS • LEARN • ACHIEVE",
      footerCopy: "© 2026 I study Café. جميع الحقوق محفوظة.",
    },
  };

  var lang = CFG.defaultLang === "ar" ? "ar" : "en";
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (e) {}

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  function t(key, vars) {
    var text = (dict[lang] && dict[lang][key]) || dict.en[key] || key;
    if (vars)
      Object.keys(vars).forEach(function (k) {
        text = text.replace("{" + k + "}", vars[k]);
      });
    return text;
  }

  // اسم/وصف حسب اللغة: name_ar إذا عربي وإلا name
  function pick(obj, field) {
    if (!obj) return "";
    return obj[field + "_" + lang] || obj[field] || "";
  }

  // نص من config على شكل { "en": "...", "ar": "..." }
  function cfgText(o) {
    if (!o) return "";
    if (typeof o === "string") return o;
    return o[lang] || o.en || "";
  }

  function apply(root) {
    root = root || document;
    [].forEach.call(root.querySelectorAll("[data-i18n]"), function (n) {
      n.textContent = t(n.getAttribute("data-i18n"));
    });
    [].forEach.call(root.querySelectorAll("[data-i18n-placeholder]"), function (n) {
      n.setAttribute("placeholder", t(n.getAttribute("data-i18n-placeholder")));
    });
    [].forEach.call(root.querySelectorAll("[data-i18n-aria]"), function (n) {
      n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria")));
    });
    [].forEach.call(root.querySelectorAll("[data-lang-label]"), function (n) {
      n.textContent = lang === "ar" ? "EN" : "AR";
    });
  }

  function toggle() {
    try {
      localStorage.setItem(KEY, lang === "ar" ? "en" : "ar");
    } catch (e) {}
    location.reload();
  }

  function set(l) {
    try {
      localStorage.setItem(KEY, l);
    } catch (e) {}
    location.reload();
  }
  window.i18n = { set: set, lang: lang, t: t, pick: pick, cfgText: cfgText, apply: apply, toggle: toggle };
  apply(document);
})();
