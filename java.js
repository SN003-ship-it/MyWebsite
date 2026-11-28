document.addEventListener("DOMContentLoaded", () => {
  // to fade out opening curtain smoothly
  window.setTimeout(() => {
    document.body.classList.remove("is-loading");
  }, 350);

  // Close mobile nav drawer when a link is clicked
  const navToggle = document.getElementById("nav-toggle");
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle) navToggle.checked = false;
    });
  });

  //  Gentle scroll reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // for gallery & Storybook Modals
  const galleryModal = document.getElementById("galleryModal");
  const coloringModal = document.getElementById("coloringModal");
  const openModalBtn = document.getElementById("openModalBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openColoringModalBtn = document.getElementById("openColoringModalBtn");
  const closeColoringCloseBtn = document.getElementById("closeColoringCloseBtn");

  const openDialog = (modal) => {
    if (!modal) return;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  const closeDialog = (modal) => {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (
      !galleryModal?.classList.contains("is-open") &&
      !coloringModal?.classList.contains("is-open") &&
      !document.getElementById("imageLightbox")?.classList.contains("is-open")
    ) {
      document.body.style.overflow = "";
    }
  };

  openModalBtn?.addEventListener("click", () => openDialog(galleryModal));
  closeModalBtn?.addEventListener("click", () => closeDialog(galleryModal));
  openColoringModalBtn?.addEventListener("click", () => openDialog(coloringModal));
  closeColoringCloseBtn?.addEventListener("click", () => closeDialog(coloringModal));

  // Close modals when clicking the backdrop
  [galleryModal, coloringModal].forEach((modal) => {
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeDialog(modal);
    });
  });

  // Escape key closes lightbox first, then any open modal
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const lightbox = document.getElementById("imageLightbox");
    if (lightbox?.classList.contains("is-open")) {
      window.closeFullImage();
    } else if (galleryModal?.classList.contains("is-open")) {
      closeDialog(galleryModal);
    } else if (coloringModal?.classList.contains("is-open")) {
      closeDialog(coloringModal);
    }
  });
});

// Lightbox functions (called by inline onclick attributes)
window.openFullImage = function (title, tag, imgSrc) {
  const lightbox = document.getElementById("imageLightbox");
  const placeholder = document.getElementById("lightboxImagePlaceholder");
  const titleEl = document.getElementById("lightboxTitle");
  const tagEl = document.getElementById("lightboxTag");

  if (!lightbox || !placeholder) return;

  titleEl.textContent = title || "";
  tagEl.textContent = tag || "";

  if (imgSrc) {
    placeholder.innerHTML = `<img src="${imgSrc}" alt="${title || "Artwork preview"}">`;
  } else {
    placeholder.textContent = "Preview unavailable";
  }

  lightbox.classList.add("is-open");
  document.body.style.overflow = "hidden";
};

window.closeFullImage = function () {
  const lightbox = document.getElementById("imageLightbox");
  if (!lightbox) return;
  lightbox.classList.remove("is-open");

  const anyModalOpen = document.querySelector(".modal.is-open");
  if (!anyModalOpen) {
    document.body.style.overflow = "";
  }
};

document.getElementById("imageLightbox")?.addEventListener("click", (e) => {
  if (e.target.id === "imageLightbox") {
    window.closeFullImage();
  }
});