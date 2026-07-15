const projects = {
  fashion: {
    index: "01",
    title: "伯德小姐 · 女装电商视觉系统",
    meta: "DOMESTIC PROJECT · FASHION",
    description:
      "围绕轻职场女装建立温暖、克制的电商视觉。通过模特场景、面料细节与移动端页面节奏，将通勤气质和产品信息整合为一致的品牌体验。",
    tags: ["视觉策略", "主图设计", "详情页", "移动端"],
    image: "assets/images/domestic-fashion.png",
    alt: "伯德小姐女装电商视觉系统完整长图",
    width: 1920,
    height: 28381,
  },
  audio: {
    index: "02",
    title: "索爱耳机 · 消费电子电商视觉",
    meta: "DOMESTIC PROJECT · CONSUMER TECH",
    description:
      "以清透蓝白色调塑造轻盈、年轻的消费电子形象。项目覆盖日常图、活动图与详情页，用场景化表达连接舒适佩戴、音质体验和智能功能。",
    tags: ["消费电子", "活动视觉", "移动详情", "视觉规范"],
    image: "assets/images/domestic-audio.png",
    alt: "索爱耳机消费电子电商视觉完整长图",
    width: 1920,
    height: 27674,
  },
  hair: {
    index: "03",
    title: "POZTL 护发精油 · 详情页设计",
    meta: "DOMESTIC PROJECT · BEAUTY CARE",
    description:
      "以琥珀金和奶油白构建轻奢护发氛围，围绕毛躁修护、成分功效与使用步骤组织内容。通过流体质感和发丝细节，强化精油的滋养感与产品可信度。",
    tags: ["美妆个护", "详情页", "成分视觉", "版式设计"],
    image: "assets/images/hair-oil.png",
    alt: "POZTL 护发精油详情页设计展示长图",
    width: 1920,
    height: 3670,
  },
  global: {
    index: "04",
    title: "跨境项目合集 · Amazon 视觉设计",
    meta: "CROSS-BORDER PROJECT · AMAZON",
    description:
      "集合投影仪、护肤精华、摄影灯与宠物清洁产品，以海外平台的阅读习惯重新组织功能信息。不同品类采用差异化场景和色彩，同时保持卖点表达直接、清晰。",
    tags: ["Amazon", "跨境电商", "场景视觉", "信息设计"],
    image: "assets/images/cross-border.png",
    alt: "Amazon 跨境电商视觉项目合集完整长图",
    width: 1920,
    height: 18593,
  },
  other: {
    index: "05",
    title: "其它项目 · 品类视觉与 AIGC 实验",
    meta: "OTHER PROJECTS · VISUAL EXPLORATION",
    description:
      "从美妆、服饰到家电与数码产品，探索不同材质、光影和品牌语气的视觉表达。AIGC 海报实验进一步拓展了构图、风格与产品场景的创作边界。",
    tags: ["品类视觉", "产品渲染", "AIGC", "海报设计"],
    image: "assets/images/other-projects.png",
    alt: "其它项目与 AIGC 视觉实验合集完整长图",
    width: 1920,
    height: 26261,
  },
};

const projectOrder = Object.keys(projects);
const projectCards = [...document.querySelectorAll(".project-card")];
const filters = [...document.querySelectorAll(".filter")];
const projectImage = document.querySelector("#projectImage");
const projectTitle = document.querySelector("#projectTitle");
const projectMeta = document.querySelector("#projectMeta");
const projectDescription = document.querySelector("#projectDescription");
const projectTags = document.querySelector("#projectTags");
const imageStatus = document.querySelector("#imageStatus");
const stageIndex = document.querySelector("#stageIndex");
const imageLoader = document.querySelector("#imageLoader");
const viewer = document.querySelector("#viewer");
const viewerScroll = document.querySelector("#viewerScroll");
const fitButton = document.querySelector("#fitButton");
const naturalButton = document.querySelector("#naturalButton");
const fullscreenButton = document.querySelector("#fullscreenButton");
const viewerHint = document.querySelector("#viewerHint");

let activeProject = "fashion";
let activeFilter = "all";

function setViewMode(mode) {
  const natural = mode === "natural";
  viewer.classList.toggle("is-natural", natural);
  fitButton.classList.toggle("is-active", !natural);
  naturalButton.classList.toggle("is-active", natural);
  fitButton.setAttribute("aria-pressed", String(!natural));
  naturalButton.setAttribute("aria-pressed", String(natural));
  viewerHint.textContent = natural
    ? "当前为 1920px 原始尺寸 · 可横向与纵向滚动检查细节"
    : "向下滚动浏览完整项目 · 点击“1:1 原始尺寸”检查细节";
  viewerScroll.scrollTo({ left: 0, top: 0, behavior: "smooth" });
}

function renderProject(key, shouldScroll = false) {
  const project = projects[key];
  if (!project) return;
  activeProject = key;
  imageLoader.classList.remove("is-hidden");
  projectCards.forEach((card) => card.classList.toggle("is-active", card.dataset.project === key));
  projectTitle.textContent = project.title;
  projectMeta.textContent = project.meta;
  projectDescription.textContent = project.description;
  projectTags.innerHTML = project.tags.map((tag) => `<li>${tag}</li>`).join("");
  imageStatus.textContent = `${project.width} × ${project.height} PX`;
  stageIndex.textContent = `PROJECT ${project.index} / 05`;
  projectImage.width = project.width;
  projectImage.height = project.height;
  projectImage.alt = project.alt;
  setViewMode("fit");
  if (projectImage.getAttribute("src") !== project.image) {
    projectImage.src = project.image;
  } else if (projectImage.complete) {
    imageLoader.classList.add("is-hidden");
  }
  if (shouldScroll && window.innerWidth < 821) {
    document.querySelector(".project-stage").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => renderProject(card.dataset.project, true));
});

projectImage.addEventListener("load", () => imageLoader.classList.add("is-hidden"));
projectImage.addEventListener("error", () => {
  imageLoader.querySelector("b").textContent = "IMAGE FAILED TO LOAD";
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    activeFilter = filter.dataset.filter;
    filters.forEach((item) => item.classList.toggle("is-active", item === filter));
    projectCards.forEach((card) => {
      card.hidden = activeFilter !== "all" && card.dataset.category !== activeFilter;
    });
    const visibleCards = projectCards.filter((card) => !card.hidden);
    if (!visibleCards.some((card) => card.dataset.project === activeProject) && visibleCards[0]) {
      renderProject(visibleCards[0].dataset.project);
    }
  });
});

fitButton.addEventListener("click", () => setViewMode("fit"));
naturalButton.addEventListener("click", () => setViewMode("natural"));

fullscreenButton.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await viewer.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    viewer.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

document.addEventListener("fullscreenchange", () => {
  fullscreenButton.textContent = document.fullscreenElement ? "×" : "⛶";
  fullscreenButton.setAttribute("aria-label", document.fullscreenElement ? "退出全屏" : "全屏聚焦");
});

document.querySelector("#nextProject").addEventListener("click", () => {
  const visible = projectCards.filter((card) => !card.hidden).map((card) => card.dataset.project);
  const nextIndex = (visible.indexOf(activeProject) + 1) % visible.length;
  renderProject(visible[nextIndex]);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const navLinks = [...document.querySelectorAll(".main-nav a")];
const navSections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 }
);
navSections.forEach((section) => navObserver.observe(section));

const pageProgress = document.querySelector("#pageProgress");
const backToTop = document.querySelector("#backToTop");
window.addEventListener(
  "scroll",
  () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    pageProgress.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    backToTop.classList.toggle("is-visible", window.scrollY > 700);
  },
  { passive: true }
);
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const menuButton = document.querySelector("#menuButton");
const mainNav = document.querySelector("#mainNav");
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  mainNav.classList.toggle("is-open", !open);
});
navLinks.forEach((link) =>
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("is-open");
  })
);

const toast = document.querySelector("#toast");
document.querySelector("#copyEmail").addEventListener("click", async (event) => {
  const email = event.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const input = document.createElement("textarea");
    input.value = email;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
});

window.addEventListener("pointermove", (event) => {
  const light = document.querySelector(".ambient-light");
  light.style.left = `${event.clientX}px`;
  light.style.top = `${event.clientY}px`;
});

renderProject(activeProject);
