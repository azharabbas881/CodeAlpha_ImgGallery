document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("closeBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentIndex = 0;

  // Helper: Return only the items visible under the current filter
  function getVisibleItems() {
    return galleryItems.filter((item) => !item.classList.contains("hide"));
  }

  // 1. Category Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button state
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      // Show or hide cards based on selected category
      galleryItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        if (filterValue === "all" || filterValue === category) {
          item.classList.remove("hide");
        } else {
          item.classList.add("hide");
        }
      });
    });
  });

  // 2. Lightbox Open & Content Update
  function openLightbox(index) {
    const visibleItems = getVisibleItems();
    if (!visibleItems.length) return;

    currentIndex = index;
    updateLightboxContent(visibleItems[currentIndex]);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Prevent background scrolling
  }

  function updateLightboxContent(item) {
    const img = item.querySelector("img");
    const title = item.querySelector("h3").textContent;

    lightboxImg.style.opacity = "0";
    setTimeout(() => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = title;
      lightboxImg.style.opacity = "1";
    }, 150);
  }

  // Attach click listener to each gallery card
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const visibleItems = getVisibleItems();
      const visibleIndex = visibleItems.indexOf(item);
      openLightbox(visibleIndex);
    });
  });

  // 3. Lightbox Navigation (Next / Prev / Close)
  function showNext() {
    const visibleItems = getVisibleItems();
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightboxContent(visibleItems[currentIndex]);
  }

  function showPrev() {
    const visibleItems = getVisibleItems();
    currentIndex =
      (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxContent(visibleItems[currentIndex]);
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Restore background scrolling
  }

  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showNext();
  });

  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showPrev();
  });

  closeBtn.addEventListener("click", closeLightbox);

  // Close when clicking the dark backdrop outside the image
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard Navigation (Arrow keys & Escape)
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;

    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "Escape") closeLightbox();
  });
});
