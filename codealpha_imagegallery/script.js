// Gallery state
const gallery = document.querySelector(".gallery");
let allImages = document.querySelectorAll(".gallery img");
let filteredImages = Array.from(allImages);
let currentIndex = 0;

// DOM Elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter-btn");
const visibleCount = document.getElementById("visible-count");
const currentIndexSpan = document.getElementById("current-index");
const totalImagesSpan = document.getElementById("total-images");

// Open lightbox
allImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    // Find the actual index in filtered images
    currentIndex = filteredImages.indexOf(img);
    openLightbox(img.src, img.alt);
  });
});

function openLightbox(src, alt) {
  lightbox.style.display = "flex";
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  updateImageInfo();
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.style.display = "none";
  document.body.style.overflow = "auto";
}

function updateImageInfo() {
  currentIndexSpan.textContent = currentIndex + 1;
  totalImagesSpan.textContent = filteredImages.length;
}

// Lightbox Navigation
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % filteredImages.length;
  lightboxImg.src = filteredImages[currentIndex].src;
  lightboxImg.alt = filteredImages[currentIndex].alt;
  updateImageInfo();
});

prevBtn.addEventListener("click", () => {
  currentIndex =
    (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  lightboxImg.src = filteredImages[currentIndex].src;
  lightboxImg.alt = filteredImages[currentIndex].alt;
  updateImageInfo();
});

closeBtn.addEventListener("click", closeLightbox);

// Close lightbox on background click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "Escape") closeLightbox();
  }
});

// Filter functionality
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Filter images
    const filter = btn.dataset.filter;
    applyFilters(filter, searchInput.value);
  });
});

// Search functionality
searchInput.addEventListener("input", (e) => {
  const activeFilter =
    document.querySelector(".filter-btn.active").dataset.filter;
  applyFilters(activeFilter, e.target.value);
});

function applyFilters(categoryFilter, searchTerm) {
  filteredImages = Array.from(allImages).filter((img) => {
    const matchesCategory =
      categoryFilter === "all" || img.dataset.category === categoryFilter;
    const matchesSearch = img.alt
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Show/hide images
  allImages.forEach((img) => {
    img.style.display = filteredImages.includes(img) ? "block" : "none";
  });

  // Update counter
  visibleCount.textContent = filteredImages.length;
  totalImagesSpan.textContent = filteredImages.length;
  currentIndex = 0;
}

// Initialize
function init() {
  updateImageInfo();
  visibleCount.textContent = allImages.length;
}

init();
