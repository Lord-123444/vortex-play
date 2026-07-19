// Entry point for the marketing page.

(function initMain(global) {
  const baseURL = "https://joysdk.com/en/";
  const baseApi = "https://console-api.joysdk.com/console/";

  function resolveLang() {
    // Original:
    // var baseURL="https://joysdk.com/en/",lang="en";
    // let setlang=sessionStorage.getItem("lang")
    // later: lang == 'zh' switches.
    // It does not override `lang` explicitly in the original snippet, but it stores language in localStorage.
    // We'll keep identical: default lang='en' unless explicitly changed by sessionStorage somewhere else.
    // We'll mirror original storage of language.

    let lang = "en";
    const setlang = sessionStorage.getItem("lang");
    if (setlang) {
      // If sessionStorage says zh/en, honor it.
      lang = setlang;
    }
    global.lang = lang;
    try {
      localStorage.setItem("language", lang);
    } catch (e) {}
    return lang;
  }

  function setupAll() {
    const lang = resolveLang();

    // Lazy load media
    if (global.JoyLazyMedia) {
      global.JoyLazyMedia.setupLazyImages();
      global.JoyLazyMedia.setupLazyVideos();
    }

    // Video lazy requires DOMContentLoaded in original
    document.addEventListener("DOMContentLoaded", () => {
      if (global.JoyLazyMedia) {
        global.JoyLazyMedia.setupLazyImages();
        global.JoyLazyMedia.setupLazyVideos();
      }
    });

    // Swiper + news sync
    if (global.JoyNews) global.JoyNews.setupNewsSwiper();

    // Drawer overlay
    if (global.JoyDrawer) global.JoyDrawer.setupDrawer();

    // Contact + language switch + learn-more
    if (global.JoyContact) {
      // Patch: use original endpoints and markup expectations.
      const $ = global.jQuery || global.$;
      if ($ && global.validateForm == null) {
        global.JoyContact.validateForm = global.JoyContact.validateForm;
      }

      // Original inline also attached validateForm via global function declaration.
      global.validateForm = global.validateForm || global.JoyContact.validateForm;

      // Learn more button
      const newsUrl = baseURL + "news/";
      $(".learn-more-btn").on("click", function () {
        window.location.href = newsUrl;
      });

      // Language toggle
      $("#lang-btn").on("click", function () {
        const baseLang = baseURL.replace(/\/[^/]+\/$/, "/");
        if (lang === "zh") {
          window.location.href = baseLang + "en/";
          sessionStorage.setItem("lang", "en");
        } else {
          window.location.href = baseLang + "zh/";
          sessionStorage.setItem("lang", "zh");
        }
      });
    }

    // Search integration
    if (global.JoySearch) {
      global.JoySearch.setupSearch({ baseApi, baseURL });
    }

    // About us highlighting
    if (global.JoyHighlight) {
      global.JoyHighlight.setupAboutUsHighlight(lang);
    }

    // validateForm global must exist for onsubmit
    if (typeof global.validateForm !== "function" && global.JoyContact) {
      global.validateForm = global.JoyContact.validateForm;
    }
  }

  document.addEventListener("DOMContentLoaded", setupAll);
})(window);

