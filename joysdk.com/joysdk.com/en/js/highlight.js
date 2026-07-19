// Highlight words inside About Us text blocks.

(function initHighlight(global) {
  function highlightWords(el, tokens, color, useMultiWordQuote) {
    let text = el.textContent;

    tokens.forEach((token) => {
      const index = text.indexOf(token);
      if (index === -1) return;

      if (useMultiWordQuote) {
        const chars = [...token];
        let before = text.substring(0, index);
        chars.forEach((ch) => {
          before += `<span style="color: ${color}">${ch}</span>`;
        });
        before += text.substring(index + token.length);
        text = before;
      } else {
        const parts = token.split(" ");
        let before = text.substring(0, index);
        parts.forEach((part, i) => {
          before += `<span style="color: ${color}">${part}</span>`;
          if (i < parts.length - 1) before += " ";
        });
        before += text.substring(index + token.length);
        text = before;
      }
    });

    el.innerHTML = text;
  }

  function setupAboutUsHighlight(lang) {
    const $ = global.jQuery || global.$;
    if (!$) return;

    const color = window.innerWidth > 992 ? "#F7FB17" : "#FE541F";

    if (lang === "zh") {
      $(".about-us .left-content .item .right-text ul li").each(function () {
        highlightWords(
          this,
          ["“专注游戏、服务平台”", "游戏产品", "贴近用户"],
          color,
          true
        );
      });
    } else {
      $(".about-us .left-content .item .right-text ul li").each(function () {
        highlightWords(
          this,
          ["\"focusing on games and servicing platforms\"", "game products", "user - centric"],
          color,
          false
        );
      });
    }
  }

  global.JoyHighlight = { highlightWords, setupAboutUsHighlight };
})(window);

