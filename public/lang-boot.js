(function () {
  var lang = "en";
  try {
    var stored = localStorage.getItem("nr-lang");
    if (stored === "en" || stored === "ar") {
      lang = stored;
    } else if ((navigator.language || "").toLowerCase().indexOf("ar") === 0) {
      lang = "ar";
    }
  } catch (error) {
    lang = (navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
})();
