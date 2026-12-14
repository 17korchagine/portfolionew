
(() => {
  const imagePaths = [
    "k7.jpg", "k1.jpg", "k2.jpg", "k9.jpg",
    "k3.jpg", "k4.jpg", "k5.jpg", "k6.jpg",
    "k7.jpg", "k8.jpg", "k9.jpg", "k10.jpg"
  ];

  const projects = [
    {
      title: "Light Fabrics",
      date: "2025",
      category: "concept",
      image: "light_fabrics/template-website.jpg",
      mobileImage: "light_fabrics/template-website-mobile.jpg",
      hoverImage: "",
      link: "light_fabrics.html",
      detailImages: [],
      description: ""
    },




    {
      title: "A Question Of Privacy",
      date: "2025",
      category: "print",
      image: "privacy_book/template-website.jpg",
      mobileImage: "privacy_book/template-website-mobile.jpg",
      hoverImage: "",
      link: "privacy_book.html",
      detailImages: [],
      description: ""
    },

    {
      title: "When Will I Be?",
      date: "2026",
      category: "print",
      image: "wwib_book/template-website-1.jpg",
      mobileImage: "wwib_book/template-website-mobile.jpg",
      hoverImage: "",
      link: "wwib_book.html",
      detailImages: [],
      description: ""
    },

 
    {
  title: "Video Reel",
  date: "2026",
  category: "video",
  type: "reel",
  image: "reel/reel-web-2.jpg",
  mobileImage: "reel/template-website-mobile.jpg",
  hoverImage: "",
  link: "https://www.youtube.com/watch?v=IARy-qI5jPA&feature=youtu.be",
  detailImages: [],
  description: ""
},


    {
      title: "Last Moments Aggregate",
      date: "2025",
      category: "web",
      image: "lag/template-website.jpg",
      mobileImage: "lag/template-website-mobile.jpg",
      hoverImage: "",
      link: "aggregate.html",
      detailImages: [],
      description: ""
    },
    {
      title: "TalkToDeadPeople.live",
      date: "2025",
      category: "web",
      image: "ghost/template-website.jpg",
      mobileImage: "ghost/template-website-mobile.jpg",
      hoverImage: "",
      link: "ghosts.html",
      detailImages: [],
      description: ""
    },

    {
      title: "LOASIS: Too Good Too Go",
      date: "2024",
      category: "concept",
      image: "tgt/template-website.jpg",
      mobileImage: "tgt/template-websit-mobile.jpg",
      hoverImage: "",
      link: "tgt.html",
      detailImages: [],
      description: ""
    },

        {
      title: "Vortragsreihe Austellen",
      date: "2026",
      category: "print",
      image: "muros plakate/muros-web-1.jpg",
      mobileImage: "muros plakate/plakat1.png",
      hoverImage: "",
      link: "muros.html",
      detailImages: [],
      description: ""
    },

  ];

  const rotatingTitle = document.getElementById("rotatingTitle");
  const landingVisual = document.getElementById("landingVisual");
  const workContainer = document.getElementById("workContainer");
  const filterMenu = document.getElementById("filterMenu");
  const projectDetail = document.getElementById("projectDetail");
  const detailContent = document.getElementById("detailContent");
  const detailClose = document.getElementById("detailClose");

  if (
    !rotatingTitle ||
    !workContainer ||
    !filterMenu ||
    !projectDetail ||
    !detailContent ||
    !detailClose
  ) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let currentImageIndex = 0;
  let activeProjectLink = null;

  imagePaths.forEach((path) => {
    const preload = new Image();
    preload.src = path;
  });

  function showNextTitleImage() {
    const image = document.createElement("img");
    image.src = imagePaths[currentImageIndex % imagePaths.length];
    image.alt = "Seventeen Korchagine";
    image.decoding = "async";

    image.onerror = () => {
      rotatingTitle.innerHTML =
        '<span class="fallback-title">seventeen korchagine</span>';
    };

    rotatingTitle.replaceChildren(image);
    currentImageIndex += 1;
  }

  if (imagePaths.length) {
    showNextTitleImage();

    if (!prefersReducedMotion) {
      window.setInterval(showNextTitleImage, 250);
    }
  }

  function isMobile() {
    return window.matchMedia("(max-width: 600px)").matches;
  }

  function createProject(project, index) {
    const article = document.createElement("article");
    const layouts = [
      "layout-wide",
      "layout-narrow",
      "layout-narrow",
      "layout-wide",
      "layout-half"
    ];

    article.className = `work-item ${layouts[index % layouts.length]}`;

    const link = document.createElement("a");
    link.className = "work-link";
    link.href = project.link || "#";
    link.setAttribute(
      "aria-label",
      `${project.title}, ${project.date}`
    );

    const imageWrap = document.createElement("div");
    imageWrap.className = "work-image-wrap";

    const image = document.createElement("img");
    image.className = "work-image";
    image.src =
      isMobile() && project.mobileImage
        ? project.mobileImage
        : project.image;

    image.alt = project.title;
    image.loading = index < 2 ? "eager" : "lazy";
    image.decoding = "async";

    image.onerror = () => {
      if (
        isMobile() &&
        project.mobileImage &&
        image.src.endsWith(project.mobileImage)
      ) {
        image.src = project.image;
      } else {
        imageWrap.classList.add("image-unavailable");
        image.style.minHeight = "180px";
        image.style.objectFit = "contain";
      }
    };

    if (
      project.hoverImage &&
      project.hoverImage !== project.image
    ) {
      const hoverImage = document.createElement("img");
      hoverImage.className = "work-image-hover";
      hoverImage.src = project.hoverImage;
      hoverImage.alt = "";
      hoverImage.setAttribute("aria-hidden", "true");
      hoverImage.loading = "lazy";
      hoverImage.onerror = () => hoverImage.remove();

      image.classList.add("has-hover");
      imageWrap.append(hoverImage);
    }

    imageWrap.prepend(image);
    link.append(imageWrap);

    const caption = document.createElement("div");
    caption.className = "work-caption";

    const title = document.createElement("h2");
    title.className = "work-title";
    title.textContent = project.title;

    const meta = document.createElement("div");
    meta.className = "work-meta";

    const category = document.createElement("span");
    category.className = "work-category";
    category.textContent = project.category;

    const date = document.createElement("span");
    date.textContent = project.date;

    meta.append(category, date);
    caption.append(title, meta);
    link.append(caption);
    article.append(link);

    return article;
  }

  function renderWorks(filter = "all") {
    const fragment = document.createDocumentFragment();

    projects.forEach((project, index) => {
      if (filter === "all" || project.category === filter) {
        fragment.append(createProject(project, index));
      }
    });

    workContainer.replaceChildren(fragment);
  }

  function openProject(project, link, article) {
    activeProjectLink = link;

    const heading = document.createElement("div");
    heading.className = "detail-heading";

    const title = document.createElement("h2");
    title.className = "detail-title";
    title.textContent = project.title;

    const meta = document.createElement("p");
    meta.className = "detail-meta";
    meta.textContent = `${project.category} — ${project.date}`;

    heading.append(title, meta);
    detailContent.replaceChildren(heading);

    if (project.description) {
      const description = document.createElement("p");
      description.className = "detail-description";
      description.textContent = project.description;
      detailContent.append(description);
    }

    if (project.detailImages && project.detailImages.length) {
      const imageList = document.createElement("div");
      imageList.className = "detail-images";

      project.detailImages.forEach((path, index) => {
        const image = document.createElement("img");
        image.src = path;
        image.alt = `${project.title} — image ${index + 1}`;
        image.loading = "lazy";
        image.decoding = "async";

        image.onerror = () => image.remove();

        imageList.append(image);
      });

      detailContent.append(imageList);
    }

document.body.classList.add("project-open");
projectDetail.setAttribute("aria-hidden", "false");

const shell = document.querySelector(".site-shell");
const header = document.querySelector(".site-header");

requestAnimationFrame(() => {
  const headerHeight = header.offsetHeight;
  const articleTop =
    article.getBoundingClientRect().top -
    shell.getBoundingClientRect().top +
    shell.scrollTop;

  shell.scrollTo({
    top: articleTop - headerHeight,
    behavior: "smooth"
  });
});
  }

  function closeProject() {
    document.body.classList.remove("project-open");
    projectDetail.setAttribute("aria-hidden", "true");

    if (activeProjectLink && activeProjectLink.isConnected) {
      activeProjectLink.focus();
    }

    activeProjectLink = null;
  }

  workContainer.addEventListener("click", (event) => {
    const link = event.target.closest(".work-link");
    if (!link) return;

    event.preventDefault();

    const article = link.closest(".work-item");
    const visibleArticles = Array.from(
      workContainer.querySelectorAll(".work-item")
    );
    const index = visibleArticles.indexOf(article);

    const activeFilter = filterMenu.querySelector(
      ".filter-item.active"
    );

    const filter = activeFilter
      ? activeFilter.dataset.filter
      : "all";

    const visibleProjects = projects.filter(
      (project) => filter === "all" || project.category === filter
    );

    const project = visibleProjects[index];

    if (project.type === "reel") {
  window.open(project.link, "_blank", "noopener,noreferrer");
  return;
}

if (project) {
  openInfoPage(project.link, project.title, link, article);
}
  });

  document.querySelector(".main-nav")?.addEventListener("click", (event) => {
  const link = event.target.closest("a");

  if (!link) return;

  const url = link.getAttribute("href");

  if (url !== "about.html" && url !== "contact.html") return;

  event.preventDefault();

  const label = url === "about.html" ? "About" : "Contact";

  openInfoPage(url, label, link);
});



function openInfoPage(url, label, link, article = null) {
  activeProjectLink = link;

  const iframe = document.createElement("iframe");
  iframe.className = "detail-page-frame";

  const pageUrl = new URL(url, window.location.href);

  if (article) {
    pageUrl.searchParams.set("embed", "1");
  }

  iframe.src = pageUrl.toString();
  iframe.title = label;
  iframe.loading = "eager";

  detailContent.replaceChildren(iframe);

  document.body.classList.add("project-open");
  projectDetail.setAttribute("aria-hidden", "false");

  if (article) {
    const shell = document.querySelector(".site-shell");
    const header = document.querySelector(".site-header");

    requestAnimationFrame(() => {
      const articleTop =
        article.getBoundingClientRect().top -
        shell.getBoundingClientRect().top +
        shell.scrollTop;

      shell.scrollTo({
        top: articleTop - header.offsetHeight,
        behavior: "smooth"
      });
    });
  }
}


  detailClose.addEventListener("click", closeProject);

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      document.body.classList.contains("project-open")
    ) {
      closeProject();
    }
  });

  filterMenu.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    const filter = button.dataset.filter;

    filterMenu.querySelectorAll(".filter-item").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    if (document.body.classList.contains("project-open")) {
      closeProject();
    }

    renderWorks(filter);
  });

  let resizeTimer;

  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);

    resizeTimer = window.setTimeout(() => {
      const activeFilter = filterMenu.querySelector(
        ".filter-item.active"
      );

      renderWorks(
        activeFilter ? activeFilter.dataset.filter : "all"
      );
    }, 180);
  });

  landingVisual?.addEventListener("click", () => {
    document.getElementById("works")?.scrollIntoView({
      behavior: "smooth"
    });
  });

  renderWorks("all");


  const splitResizer = document.getElementById("splitResizer");

if (splitResizer) {
  let resizing = false;

  splitResizer.addEventListener("pointerdown", (event) => {
    resizing = true;
    splitResizer.setPointerCapture(event.pointerId);
    document.body.style.userSelect = "none";
  });

  splitResizer.addEventListener("pointermove", (event) => {
    if (!resizing) return;

    const minWidth = window.innerWidth * 0.25;
    const maxWidth = window.innerWidth * 0.75;
    const newWidth = Math.min(
      maxWidth,
      Math.max(minWidth, event.clientX)
    );

    document.documentElement.style.setProperty(
      "--split-left",
      `${newWidth}px`
    );
  });

  function stopResizing() {
    resizing = false;
    document.body.style.userSelect = "";
  }

  splitResizer.addEventListener("pointerup", stopResizing);
  splitResizer.addEventListener("pointercancel", stopResizing);
}


  const siteHeader = document.querySelector(".site-header");
const siteShell = document.querySelector(".site-shell");

let lastScrollPosition = 0;

function handleHeaderScroll() {
  const currentPosition = document.body.classList.contains("project-open")
    ? siteShell.scrollTop
    : window.scrollY;

  if (currentPosition <= 10) {
    siteHeader.classList.remove("header-hidden");
  } else if (currentPosition > lastScrollPosition + 5) {
    siteHeader.classList.add("header-hidden");
  } else if (currentPosition < lastScrollPosition - 5) {
    siteHeader.classList.remove("header-hidden");
  }

  lastScrollPosition = currentPosition;
}

window.addEventListener("scroll", handleHeaderScroll, {
  passive: true
});

siteShell.addEventListener("scroll", handleHeaderScroll, {
  passive: true
});


window.addEventListener("scroll", handleHeaderScroll, { passive: true });
siteShell.addEventListener("scroll", handleHeaderScroll, { passive: true });
})();
