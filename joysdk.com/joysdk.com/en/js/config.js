// Shared configuration used by the marketing-page logic.
// Keep values identical to the original inline scripts.

(function initConfig(global) {
  const baseURL = "https://joysdk.com/en/";

  // The original inline JS stored these globals:
  // - var baseURL="https://joysdk.com/en/", lang="en";
  // - let setlang=sessionStorage.getItem("lang")
  // We intentionally preserve the `lang` variable semantics.

  const state = {
    get baseURL() {
      return baseURL;
    },
    get lang() {
      return global.lang;
    },
    set lang(v) {
      global.lang = v;
    },
    get sessionLang() {
      return sessionStorage.getItem("lang");
    },
  };

  global.JoyMarketingConfig = state;
})(window);

