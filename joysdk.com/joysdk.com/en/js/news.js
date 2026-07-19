// News swiper wiring + right-side list synchronization.

(function initNews(global) {
  function setupNewsSwiper() {
    const $ = global.jQuery || global.$;
    if (!$) return;

    const newsList = $(".news .right-content .news-list .item");
    if (!newsList.length) return;

    const swiper = new global.Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: { delay: 2500, disableOnInteraction: false },
      pagination: { el: ".swiper-pagination", clickable: true },
      on: {
        slideChange: function () {
          // Original mapping: activeIndex 0..3, update right list items.
          if (this.activeIndex === 0) {
            newsList.eq(0).addClass("active").siblings().removeClass("active");
          } else if (this.activeIndex === 1) {
            newsList.eq(1).addClass("active").siblings().removeClass("active");
          } else if (this.activeIndex === 2) {
            newsList.eq(2).addClass("active").siblings().removeClass("active");
          } else if (this.activeIndex === 3) {
            newsList.eq(3).addClass("active").siblings().removeClass("active");
          }

          const slideRoot = $(this.el);
          const slides = slideRoot.find(".swiper-slide");
          const activeSlide = slides.eq(this.activeIndex);

          const title = activeSlide.attr("data-title");
          const date = activeSlide.attr("data-date");
          const type = activeSlide.attr("data-type");

          const rightItem = slideRoot.next();
          if (rightItem.length) {
            const titleEl = rightItem.find(".title");
            const dateEl = rightItem.find(".date");
            const typeEl = rightItem.find(".type");

            if (titleEl.length) titleEl.text(title || "");
            if (dateEl.length) dateEl.text(date || "");
            if (typeEl.length) typeEl.text(type || "");
          }
        },
      },
    });

    // Hover stop/start + highlight active list item.
    for (let i = 0; i < newsList.length; i++) {
      $(newsList[i]).on("mouseover", function () {
        swiper.slideTo(i);
        swiper.autoplay.stop();
      });

      $(newsList[i]).on("mouseout", function () {
        swiper.autoplay.start();
      });
    }

    // Click navigation.
    $(".swiper-slide").on("click", function () {
      window.location.href = $(this).attr("data-link");
    });

    $(".news-list .item").on("click", function () {
      window.location.href = $(this).attr("data-link");
    });

    return swiper;
  }

  global.JoyNews = { setupNewsSwiper };
})(window);

