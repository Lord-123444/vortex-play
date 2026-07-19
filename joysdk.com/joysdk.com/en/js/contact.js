// Contact form validation + submit logic.

(function initContact(global) {
  function validateForm() {
    // Keep global name because markup uses onsubmit="return validateForm()"
    const baseApi = "https://console-api.joysdk.com/console/";
    const Swal = global.Swal;

    const messageEl = document.querySelector("#message");
    const loaderEl = document.querySelector(".form-loading-mark");

    const formPayload = {
      name: document.querySelector("#name").value,
      surname: document.querySelector("#surname").value,
      emailAddress: document.querySelector("#email").value,
      message: messageEl.value,
    };

    if (messageEl.value.length > 500) {
      Swal.fire({
        text: "Sorry, 500-word limit. Please be concise. Thank you!",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }

    if (loaderEl) loaderEl.style.display = "flex";

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${baseApi}/JoyPlay/collectingInfo`);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.responseType = "json";

    xhr.onload = function () {
      try {
        if (xhr.status === 200) {
          const resp = xhr.response;
          if (resp && resp.status === 200) {
            Swal.fire({
              text: "Thank you for your masterpiece. We will contact you soon.",
              icon: "success",
              confirmButtonText: "OK",
            });
          } else {
            Swal.fire({
              text: resp && resp.msg ? resp.msg : "Failed to send the request.",
              icon: "error",
              confirmButtonText: "OK",
            });
          }
        } else {
          Swal.fire({
            text: "Failed to send the request. Please try again later.",
            icon: "warning",
            confirmButtonText: "OK",
          });
        }
      } catch (e) {
        Swal.fire({
          text: "Failed to send the request. Please try again later.",
          icon: "warning",
          confirmButtonText: "OK",
        });
      } finally {
        if (loaderEl) loaderEl.style.display = "none";
      }
    };

    xhr.send(JSON.stringify(formPayload));
    // Returning nothing matches the original behavior (return undefined)
  }

  function setupLanguageSwitch({ baseURL, lang }) {
    const $ = global.jQuery || global.$;
    if (!$) return;

    const baseLang = baseURL.replace(/\/[^/]+\/$/, "/");

    $("#lang-btn").on("click", function () {
      if (lang === "zh") {
        window.location.href = baseLang + "en/";
        sessionStorage.setItem("lang", "en");
      } else {
        window.location.href = baseLang + "zh/";
        sessionStorage.setItem("lang", "zh");
      }
    });
  }

  function setupContactActions({ baseURL }) {
    const $ = global.jQuery || global.$;
    if (!$) return;

    const newsUrl = "https://joysdk.com/en/" + "news/";
    $(".learn-more-btn").on("click", function () {
      window.location.href = newsUrl;
    });

    // Validate function must be global.
    global.validateForm = validateForm;
    setupLanguageSwitch({ baseURL });
  }

  global.JoyContact = { setupContactActions, validateForm };
})(window);

