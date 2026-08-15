/* =========================================================================
   IMAGE SOURCE CONFIG
   -------------------------------------------------------------------------
   All images load from a local folder — no external requests.

   Put your image files in the folder named below (relative to index.html),
   then update the `file` name on each entry to match your real filenames.
   Add or remove entries from the `photos` array as needed.
   ========================================================================= */
const IMAGE_FOLDER = "./images/"; // trailing slash matters

const photos = [
  { id:1,  file:"forest-mist.jpg",     title:"Forest Mist",        category:"Nature"   },
  { id:2,  file:"city-crossing.jpg",   title:"City Crossing",      category:"Urban"    },
  { id:3,  file:"quiet-portrait.jpg",  title:"Quiet Portrait",     category:"Portrait" },
  { id:4,  file:"ink-forms.jpg",       title:"Ink Forms",          category:"Abstract" },
  { id:5,  file:"coastal-line.jpg",    title:"Coastal Line",       category:"Nature"   },
  { id:6,  file:"stairwell.jpg",       title:"Stairwell",          category:"Urban"    },
  { id:7,  file:"window-light.jpg",    title:"Window Light",       category:"Portrait" },
  { id:8,  file:"grain-study.jpg",     title:"Grain Study",        category:"Abstract" },
  { id:9,  file:"canyon-edge.jpg",     title:"Canyon Edge",        category:"Nature"   },
  { id:10, file:"night-market.jpg",    title:"Night Market",       category:"Urban"    },
  { id:11, file:"side-glance.jpg",     title:"Side Glance",        category:"Portrait" },
  { id:12, file:"folded-light.jpg",    title:"Folded Light",       category:"Abstract" },
  { id:13, file:"river-bend.jpg",      title:"River Bend",         category:"Nature"   },
  { id:14, file:"rooftop-line.jpg",    title:"Rooftop Line",       category:"Urban"    },
  { id:15, file:"soft-focus.jpg",      title:"Soft Focus",         category:"Portrait" },
  { id:16, file:"static-field.jpg",    title:"Static Field",       category:"Abstract" },
];

function srcFor(photo){
  return IMAGE_FOLDER + encodeURIComponent(photo.file);
}

document.addEventListener("DOMContentLoaded", () => {
  const filtersEl = document.getElementById("filters");
  const galleryEl = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbCount = document.getElementById("lbCount");

  if (!filtersEl || !galleryEl || !lightbox) return;

  let activeCategory = "All";
  let visiblePhotos = photos.slice();
  let currentIndex = 0;

  /* ---------------- build filter buttons ---------------- */
  const categories = ["All", ...new Set(photos.map(p => p.category))];

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === "All" ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery();
    });
    filtersEl.appendChild(btn);
  });

  /* ---------------- render gallery ---------------- */
  function renderGallery(){
    galleryEl.innerHTML = "";
    visiblePhotos = activeCategory === "All"
      ? photos.slice()
      : photos.filter(p => p.category === activeCategory);

    visiblePhotos.forEach((photo, i) => {
      const frame = document.createElement("figure");
      frame.className = "frame";
      frame.style.animationDelay = (i * 0.04) + "s";
      frame.dataset.index = i;

      frame.innerHTML = `
        <span class="frame-tag">${photo.category}</span>
        <img src="${srcFor(photo)}" alt="${photo.title}" loading="lazy">
        <figcaption class="frame-meta">
          <span class="frame-title">${photo.title}</span>
          <span class="frame-num">No. ${String(photo.id).padStart(2,"0")}</span>
        </figcaption>
      `;
      frame.addEventListener("click", () => openLightbox(i));
      galleryEl.appendChild(frame);
    });
  }

  /* ---------------- lightbox logic ---------------- */
  function openLightbox(index){
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox(){
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function updateLightbox(){
    const photo = visiblePhotos[currentIndex];
    lbImg.classList.remove("show");
    const nextSrc = srcFor(photo);
    const preload = new Image();
    preload.onload = () => {
      lbImg.src = nextSrc;
      requestAnimationFrame(() => lbImg.classList.add("show"));
    };
    preload.onerror = () => {
      lbImg.src = nextSrc;
      lbImg.classList.add("show");
    };
    preload.src = nextSrc;

    lbCaption.innerHTML = `<b>${photo.title}</b> — ${photo.category}`;
    lbCount.textContent = `${currentIndex + 1} / ${visiblePhotos.length}`;
  }

  function showNext(){ currentIndex = (currentIndex + 1) % visiblePhotos.length; updateLightbox(); }
  function showPrev(){ currentIndex = (currentIndex - 1 + visiblePhotos.length) % visiblePhotos.length; updateLightbox(); }

  document.getElementById("lbNext").addEventListener("click", showNext);
  document.getElementById("lbPrev").addEventListener("click", showPrev);
  document.getElementById("lbClose").addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "Escape") closeLightbox();
  });

  renderGallery();
});