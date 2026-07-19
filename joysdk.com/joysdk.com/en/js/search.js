// Search form integration (Integrate button -> API -> redirect).

(function initSearch(global) {
  function getFormInputValue(formEl) {
    // Original selector: t.target[1].value (second element in fieldset)
    // We'll use an input selector for clarity, but keep behavior.
    const input = formEl.querySelector("input");
    return input ? input.value : "";
  }

  function setupSearch({ baseApi, baseURL }) {
    const $ = global.jQuery || global.$;
    const form = $("#search");
    if (!form.length) return;

    form.on("submit", function (event) {
      event.preventDefault();
      const value = getFormInputValue(event.target);
      if (value) {
        const xhr = new XMLHttpRequest();
        xhr.open(
          "GET",
          `${baseApi}/game/getAppInfoByAppstore?url=${encodeURIComponent(value)}`,
          true
        );

        xhr.onload = function () {
          try {
            if (xhr.status === 200) {
              const resp = JSON.parse(xhr.responseText);
              if (resp && resp.data) {
                sessionStorage.setItem(
                  "injoinProject",
                  JSON.stringify({
                    icon: resp.data.icon,
                    packageName: resp.data.bundleId,
                    name: resp.data.name,
                  })
                );
              } else if (sessionStorage.getItem("injoinProject")) {
                sessionStorage.removeItem("injoinProject");
              }
            } else if (sessionStorage.getItem("injoinProject")) {
              sessionStorage.removeItem("injoinProject");
            }
          } catch (err) {
            console.error("Error processing response:", err);
            if (sessionStorage.getItem("injoinProject")) {
              sessionStorage.removeItem("injoinProject");
            }
          } finally {
            window.location.href = baseURL + "signup";
          }
        };

        xhr.onerror = function () {
          console.error("Request failed");
          if (sessionStorage.getItem("injoinProject")) {
            sessionStorage.removeItem("injoinProject");
          }
          window.location.href = baseURL + "signup";
        };

        xhr.ontimeout = function () {
          console.error("Request timed out");
          if (sessionStorage.getItem("injoinProject")) {
            sessionStorage.removeItem("injoinProject");
          }
          window.location.href = baseURL + "signup";
        };

        xhr.timeout = 10000;
        xhr.send();
      } else {
        if (sessionStorage.getItem("injoinProject")) {
          sessionStorage.removeItem("injoinProject");
        }
        window.location.href = baseURL + "signup";
      }
    });

    // Original: $("#search").on("click", function(){ $(".email").focus() })
    $("#search").on("click", function () {
      $(".email").focus();
    });
  }

  global.JoySearch = { setupSearch };
})(window);

