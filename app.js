const PROFILE = {
  email: "lucenarajakemathew@gmail.com",
  whatsappNumber: "639918309662",
  whatsappDisplay: "+63 991 830 9662"
};

const PROJECTS = [
  {
    title: "DOG iD",
    subtitle: "Pet DTC · AI VO + B-Roll",
    cuts: [
      { label: "Hook 1", src: "videos/dogid_hook1.mp4", poster: "videos/dogid_hook1.jpg" },
      { label: "Hook 2", src: "videos/dogid_hook2.mp4", poster: "videos/dogid_hook2.jpg" },
      { label: "Hook 3", src: "videos/dogid_hook3.mp4", poster: "videos/dogid_hook3.jpg" }
    ]
  },
  {
    title: "LOCAL REVIVAL",
    subtitle: "Skincare DTC · UGC",
    cuts: [
      { label: "Hook 1", src: "videos/localrevival_hook1.mp4", poster: "videos/localrevival_hook1.jpg" },
      { label: "Hook 2", src: "videos/localrevival_hook2.mp4", poster: "videos/localrevival_hook2.jpg" },
      { label: "Hook 3", src: "videos/localrevival_hook3.mp4", poster: "videos/localrevival_hook3.jpg" },
      { label: "Hook 4", src: "videos/localrevival_hook4.mp4", poster: "videos/localrevival_hook4.jpg" }
    ]
  },
  {
    title: "UVOLA · BATCH 394",
    subtitle: "Supplement DTC · 3D Story VSL",
    cuts: [
      { label: "Hook 1", src: "videos/batch394_hook1.mp4", poster: "videos/batch394_hook1.jpg" },
      { label: "Hook 2", src: "videos/batch394_hook2.mp4", poster: "videos/batch394_hook2.jpg" },
      { label: "Hook 3", src: "videos/batch394_hook3.mp4", poster: "videos/batch394_hook3.jpg" }
    ]
  },
  {
    title: "UVOLA · BATCH 758",
    subtitle: "Supplement DTC · 3D Animated VSL",
    cuts: [
      { label: "Hook 1", src: "videos/batch758_hook1.mp4", poster: "videos/batch758_hook1.jpg" },
      { label: "Hook 2", src: "videos/batch758_hook2.mp4", poster: "videos/batch758_hook2.jpg" }
    ]
  },
  {
    title: "UVOLA · BATCH 925",
    subtitle: "Supplement DTC · AI Drama VSL",
    cuts: [
      { label: "Hook 1", src: "videos/batch925_hook1.mp4", poster: "videos/batch925_hook1.jpg" },
      { label: "Hook 2", src: "videos/batch925_hook2.mp4", poster: "videos/batch925_hook2.jpg" },
      { label: "Hook 3", src: "videos/batch925_hook3.mp4", poster: "videos/batch925_hook3.jpg" }
    ]
  },
  {
    title: "UVOLA · BATCH 262",
    subtitle: "Supplement DTC · Claymation Ad",
    cuts: [
      { label: "Final", src: "videos/batch262_final.mp4", poster: "videos/batch262_final.jpg" }
    ]
  }
];

function pauseOthers(active) {
  document.querySelectorAll(".work-card video").forEach((v) => {
    if (v !== active && !v.paused) v.pause();
  });
}

function makeVideo(cut) {
  const video = document.createElement("video");
  video.src = cut.src;
  if (cut.poster) video.poster = cut.poster;
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.controlsList = "nodownload";
  video.addEventListener("play", () => pauseOthers(video));
  return video;
}

function renderWork() {
  const grid = document.getElementById("workGrid");
  if (!grid) return;
  grid.innerHTML = "";

  PROJECTS.forEach((project) => {
    const card = document.createElement("article");
    card.className = "work-card";

    const phone = document.createElement("div");
    phone.className = "iphone-frame";

    const btnLeft = document.createElement("span");
    btnLeft.className = "iphone-btn-left";
    btnLeft.setAttribute("aria-hidden", "true");

    const btnRight = document.createElement("span");
    btnRight.className = "iphone-btn-right";
    btnRight.setAttribute("aria-hidden", "true");

    const screen = document.createElement("div");
    screen.className = "iphone-screen";

    const island = document.createElement("div");
    island.className = "dynamic-island";
    island.setAttribute("aria-hidden", "true");
    island.innerHTML = `<span class="island-cam"></span>`;

    let currentVideo = makeVideo(project.cuts[0]);
    screen.append(island, currentVideo);
    phone.append(btnLeft, btnRight, screen);

    const meta = document.createElement("div");
    meta.className = "work-meta";

    const title = document.createElement("h2");
    title.className = "work-title";
    title.textContent = project.title;
    meta.appendChild(title);

    if (project.subtitle) {
      const sub = document.createElement("p");
      sub.className = "work-sub";
      sub.textContent = project.subtitle;
      meta.appendChild(sub);
    }

    if (project.cuts.length > 1) {
      const tabs = document.createElement("div");
      tabs.className = "hook-tabs";

      project.cuts.forEach((cut, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = idx === 0 ? "hook-tab active" : "hook-tab";
        btn.textContent = cut.label;
        btn.addEventListener("click", () => {
          if (btn.classList.contains("active")) return;
          tabs.querySelectorAll(".hook-tab").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentVideo.pause();
          currentVideo.remove();
          currentVideo = makeVideo(cut);
          screen.appendChild(currentVideo);
        });
        tabs.appendChild(btn);
      });

      meta.appendChild(tabs);
    }

    card.append(phone, meta);
    grid.appendChild(card);
  });
}

function initContact() {
  const gmailLink = document.getElementById("gmailLink");
  const copyBtn = document.getElementById("copyEmailBtn");
  const waLink = document.getElementById("whatsappLink");

  if (gmailLink) {
    gmailLink.textContent = PROFILE.email;
    gmailLink.href = `mailto:${PROFILE.email}`;
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        showToast("Copied");
      } catch {
        showToast(PROFILE.email);
      }
    });
  }

  if (waLink) {
    waLink.textContent = `${PROFILE.whatsappDisplay} ↗`;
    waLink.href = `https://wa.me/${PROFILE.whatsappNumber}`;
  }
}

function initTheme() {
  const toggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const saved = localStorage.getItem("jml_theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("jml_theme", next);
    });
  }
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderWork();
  initContact();
});
