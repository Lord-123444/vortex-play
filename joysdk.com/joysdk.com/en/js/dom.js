// Lightweight DOM helpers to avoid repeated query code.

(function initDom(global) {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  global.JoyDom = { $, $$ };
})(window);

