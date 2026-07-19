// Authentication redirect logic.

(function initAuth(global) {
  // `toLogin` is invoked from inline HTML: onclick=toLogin()
  // Keep it available as a minimal global for compatibility.
  global.toLogin = function toLogin() {
    // In the original inline script: window.location.href=`https://console.joysdk.com/#/phoneLogin?redirect=%2Fdashboard&language=${lang}`
    window.location.href = `https://console.joysdk.com/#/phoneLogin?redirect=%2Fdashboard&language=${global.lang}`;
  };

  global.JoyAuth = { toLogin: global.toLogin };
})(window);

