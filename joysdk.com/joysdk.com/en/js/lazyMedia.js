// Lazy loading for images and autoplay (muted) videos.

(function initLazyMedia(global) {
  function setupLazyImages() {
    const lazyImages = document.querySelectorAll("img.lazy");
    if (!lazyImages.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        const dataSrc = img.dataset.src;
        if (dataSrc) img.src = dataSrc;
        img.classList.remove("lazy");
        obs.unobserve(img);
      });
    });

    lazyImages.forEach((img) => observer.observe(img));
  }

  function setupLazyVideos() {
    const lazyVideos = document.querySelectorAll(".lazy-video");
    if (!lazyVideos.length) return;

    const videoObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const container = entry.target;
          const sources = container.querySelectorAll("source");
          sources.forEach((source) => {
            if (!source.src) {
              const dataSrc = source.getAttribute("data-src");
              if (dataSrc) source.src = dataSrc;
            }
          });

          const video = container;
          try {
            // Original logic: n.load(); const s=n.play();
            video.load();
            const playPromise = video.play();
            if (playPromise && typeof playPromise.then === "function") {
              playPromise
                .then(() => {})
                .catch(() => {
                  video.muted = true;
                  video.play().catch(() => {});
                })
                .catch(() => {});
            }
          } catch (err) {
            // Keep silent to avoid UI disruption.
            try {
              video.muted = true;
              video.play().catch(() => {});
            } catch (e) {}
          }

          obs.unobserve(video);
        });
      },
      { threshold: 0.5 }
    );

    lazyVideos.forEach((video) => videoObserver.observe(video));
  }

  global.JoyLazyMedia = { setupLazyImages, setupLazyVideos };
})(window);

