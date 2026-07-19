// Drawer/overlay open-close logic.

(function initDrawer(global) {
  function setupDrawer() {
    const $ = global.jQuery || global.$;
    if (!$) return;

    $("#openDrawer").on("click", function () {
      $("#drawer").addClass("active");
      $("#overlay").addClass("active");
    });

    $("#closeDrawer").on("click", function () {
      $("#drawer").removeClass("active");
      $("#overlay").removeClass("active");
      $("#openDrawer").removeClass("active");
    });

    $("#overlay").on("click", function () {
      $("#drawer").removeClass("active");
      $("#overlay").removeClass("active");
      $("#openDrawer").removeClass("active");
    });
  }

  global.JoyDrawer = { setupDrawer };
})(window);

