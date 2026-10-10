import * as THREE from "./vendor/three.module.js";
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const iconPaths = {
  museum: "M3 9h18L12 3 3 9Z M5 11v7m5-7v7m4-7v7m5-7v7M3 21h18M2 18h20",
  diamond: "m12 3 8 5-8 13L4 8l8-5Z M4 8h16M8 8l4 13 4-13M8 8l4-5 4 5",
  compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z m4-16-3 7-7 3 3-7 7-3Z",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  check: "m5 12 4 4L19 6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  edit: "m15 4 5 5M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15v5Z",
  help: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01",
  mouse:
    "M12 3v6M8 3h8a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z",
  reset: "M3 4v6h6M3 10a9 9 0 1 1 2 8",
  layout: "M3 3h18v18H3V3Zm0 6h18M9 9v12",
  sparkles:
    "m12 3 2.8 6.2L21 12l-6.2 2.8L12 21l-2.8-6.2L3 12l6.2-2.8L12 3ZM20 2v4m-2-2h4",
  sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  plant: "M12 21v-9M12 14C3 15 3 7 3 7s9-1 9 7Zm0-4c0-7 9-7 9-7s0 9-9 9M9 21h6",
  info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 11v6m0-10h.01",
  upload: "M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6",
  move: "M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3",
  trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  search: "M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm6-2 6 6",
  close: "M6 6l12 12M6 18 18 6",
  image: "M3 3h18v18H3V3Zm0 13 6-6 4 4 3-3 5 5M16 8h.01",
  pin: "M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13Zm0-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  play: "m9 5 11 7-11 7V5Z",
  lock: "M5 10h14v11H5V10Zm3 0V7a4 4 0 0 1 8 0v3",
  folder: "M3 6h7l2 3h9v12H3V6Z",
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${iconPaths[name] || iconPaths.sparkles}"/></svg>`;
function fillIcons(root = document) {
  root
    .querySelectorAll("[data-icon]")
    .forEach((e) => (e.innerHTML = icon(e.dataset.icon)));
}
fillIcons();
const escapeHTML = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const svgURL = (s) =>
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
function landscape(type) {
  const start =
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="440" viewBox="0 0 640 440"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b5c3bd"/><stop offset="1" stop-color="#e8e3c9"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#799590"/><stop offset="1" stop-color="#c8c9ae"/></linearGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".11"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter></defs><g filter="url(#grain)"><path fill="url(#sky)" d="M0 0h640v440H0z"/>';
  let art = "";
  if (type === "mountain")
    art =
      '<path fill="#a0aca7" d="m0 285 92-130 59 55 119-166 78 107 50-50 160 184 82-43v198H0Z"/><path fill="#667d78" d="m0 310 178-156 72 56 97-123 193 230 100-70v193H0Z"/><path fill="#e6e8d7" d="m178 154-55 49 45-18 11 28 28-19 43 16Zm169-67-47 80 49-16 26 28-7-48 51 42Z"/><path fill="#415c56" d="m0 393 102-90 64 32 83-39 109 87 70-32 86 33 126-59v115H0Z"/><path fill="#adb2a0" d="m362 440-106-83 34 6 114 77Z"/>';
  if (type === "coast")
    art =
      '<circle cx="457" cy="117" r="34" fill="#e9d7a5"/><path fill="#6d9290" d="M0 216h640v224H0z"/><path fill="#8aa4a0" d="m0 251 640-14v64L0 330Z"/><path fill="#e5d9b6" d="M0 364q221-107 392-73t248-20v169H0Z"/><path fill="none" stroke="#f5ebcf" stroke-width="5" d="M0 350q215-83 374-70t266-28"/><path fill="#506b60" d="M0 155q80-33 101 25l28 90-129 52Z"/><path fill="#8a8667" d="m0 212 54-11 40 36 8 52-102 39Z"/>';
  if (type === "lake")
    art =
      '<path fill="#96a391" d="m0 234 96-88 85 93 113-129 171 127 98-79 77 64v218H0Z"/><path fill="#587363" d="m0 273 75-35 104 57 107-71 80 66 89-27 96-41 89 39v179H0Z"/><path fill="url(#water)" d="M0 299h640v141H0z"/><path stroke="#bdc9b3" stroke-width="2" fill="none" d="M67 330h278m28 26h178m-420 35h243m33 26h180"/><path fill="#354f3e" d="m0 440 66-114 70 114ZM32 367l31-54 33 54ZM522 440l59-131 59 131Zm29-77 30-78 29 78Z"/>';
  if (type === "forest")
    art =
      '<path fill="#b5b9a0" d="M0 180h640v260H0z"/><path fill="#697b5d" d="m0 395 31-120 31 120 26-178 50 178 40-148 40 148 25-202 60 202 35-124 38 124 22-175 48 175 27-127 32 127 40-177 43 177v45H0Z"/><path fill="#395542" d="m0 440 52-283 52 283 38-154 39 154 46-292 64 292 54-201 47 201 49-263 57 263 42-221 50 221Z"/><path fill="#b0b092" d="m234 440 44-164 20 2-16 162Z"/><path stroke="#2d4638" stroke-width="8" d="M57 0 32 440M151 0l13 440M455 0l-16 440M603 0l-45 440"/>';
  return svgURL(start + art + "</g></svg>");
}
const artImages = Object.fromEntries(
  ["mountain", "coast", "lake", "forest"].map((x) => [x, landscape(x)]),
);
function artifactSVG(kind) {
  let art;
  if (kind === "vase")
    art =
      '<ellipse cx="160" cy="215" rx="57" ry="9" fill="#76745a" opacity=".18"/><path d="M139 45h42v22q-5 10 1 26c45 21 46 75 14 103q-8 8-12 14h-47q-5-6-12-14c-34-32-28-86 15-102 7-15 2-20-1-27Z" fill="url(#gold)"/><path d="M133 95C88 69 100 160 125 166m64-72c46-25 34 66 10 71" fill="none" stroke="#9c8050" stroke-width="10"/><path d="M140 51h40m-41 17h41m-50 81h63m-57 10h54m-52 50h48" stroke="#725d3c" stroke-width="3" fill="none"/><path d="M147 76q-32 80-6 116" stroke="#f3e2b3" stroke-width="4" fill="none" opacity=".5"/>';
  else if (kind === "pagoda")
    art =
      '<ellipse cx="160" cy="218" rx="67" ry="9" fill="#596147" opacity=".18"/><path fill="#8c7957" d="M124 197h72v14h-72Zm10-143h52v148h-52Z"/><path stroke="#e0c997" stroke-width="5" d="M143 70v133m34-133v133"/><g fill="#53614c" stroke="#3e4d3c" stroke-width="2"><path d="M160 34q-17 29-46 34h92q-32-7-46-34Z"/><path d="M160 79q-27 34-58 40h116q-36-9-58-40Z"/><path d="M160 126q-31 36-73 41h146q-43-5-73-41Z"/></g><path stroke="#cfb886" stroke-width="3" d="M160 17v18M116 70h87m-98 50h110m-124 48h138"/><path fill="#3b4936" d="M152 181h16v21h-16Z"/>';
  else if (kind === "pyramid")
    art =
      '<ellipse cx="160" cy="213" rx="103" ry="13" fill="#947c49" opacity=".2"/><path fill="#bea36a" d="m166 37 97 166-108 18-94-30Z"/><path fill="#e0c38a" d="m166 37-11 184-94-30Z"/><path fill="#9c824e" d="m166 37 97 166-108 18Z"/><path fill="none" stroke="#b39962" stroke-width="2" d="m152 65-36 31m-15 25 43 9m-53 7 51 12m-68 7 65 17m-76 1 73 21"/><path fill="none" stroke="#78633b" stroke-width="1.5" d="m174 67 18-3m-19 25 30-4m-31 29 48-8m-50 34 65-10m-66 37 82-13m-84 36 97-15"/>';
  else
    art =
      '<ellipse cx="160" cy="211" rx="65" ry="11" fill="#74755c" opacity=".2"/><path fill="#aaa68c" d="M114 211h91l-12-58-17-7v-25h-31v25l-19 9Z"/><path fill="#d4ceae" d="m140 57 32-13 28 22-3 38-20 29-25-7-19-30Z"/><path fill="#b1aa8b" d="m173 49 22 16-5 40-12 21-6-20 11-14-12-4Z"/><path fill="#77765e" d="m133 76 4-23 32-18 34 19-7 15-35-9Z"/><path fill="#ddd7bb" d="m133 154-19 47h45l-10-56Z"/><path stroke="#938d71" d="m150 87 9-2m14 0 9 2m-22 29h16" fill="none" stroke-width="2"/>';
  return `<svg class="artifact-art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240"><defs><linearGradient id="gold"><stop stop-color="#b0925d"/><stop offset=".35" stop-color="#e4c88e"/><stop offset=".68" stop-color="#b09058"/><stop offset="1" stop-color="#927443"/></linearGradient></defs>${art}</svg>`;
}
const seedCollection = [
  {
    id: "mountain",
    type: "photo",
    name: "群山之间",
    location: "瑞士 · 阿尔卑斯",
    date: "2025.06.18",
    src: artImages.mountain,
    sample: true,
  },
  {
    id: "vase",
    type: "artifact",
    name: "古典双耳瓶",
    location: "意大利 · 罗马",
    date: "2025.05.12",
    kind: "vase",
    sample: true,
  },
  {
    id: "coast",
    type: "photo",
    name: "海风来信",
    location: "意大利 · 阿马尔菲",
    date: "2025.05.16",
    src: artImages.coast,
    sample: true,
  },
  {
    id: "pagoda",
    type: "artifact",
    name: "东方琉璃塔",
    location: "中国 · 杭州",
    date: "2025.04.02",
    kind: "pagoda",
    sample: true,
  },
  {
    id: "lake",
    type: "photo",
    name: "山间的第一道光",
    location: "中国 · 喀纳斯",
    date: "2025.09.20",
    src: artImages.lake,
    sample: true,
  },
  {
    id: "pyramid",
    type: "artifact",
    name: "金字塔的回响",
    location: "埃及 · 吉萨",
    date: "2025.03.08",
    kind: "pyramid",
    sample: true,
  },
  {
    id: "forest",
    type: "photo",
    name: "走进一片寂静",
    location: "中国 · 大兴安岭",
    date: "2025.09.23",
    src: artImages.forest,
    sample: true,
  },
  {
    id: "bust",
    type: "artifact",
    name: "时光的守望者",
    location: "希腊 · 雅典",
    date: "2025.05.08",
    kind: "bust",
    sample: true,
  },
];
const defaultState = {
  name: "林间的私人博物馆",
  activeRoom: "main",
  rooms: [
    {
      id: "main",
      name: "记忆主厅",
      theme: "european",
      color: "ivory",
      light: 75,
      plants: true,
      items: [
        { id: "a", collectionId: "mountain", x: -3.8, z: -3.4, rot: 0 },
        { id: "b", collectionId: "lake", x: 3.6, z: -3.4, rot: 0 },
        { id: "c", collectionId: "vase", x: 0, z: -0.5, rot: 0 },
        { id: "d", collectionId: "pagoda", x: -3.4, z: 0.9, rot: 0 },
        { id: "e", collectionId: "pyramid", x: 3.5, z: 0.9, rot: 0 },
        { id: "f", collectionId: "coast", x: -4.8, z: -0.8, rot: 55 },
      ],
    },
    {
      id: "travel",
      name: "旅行印记",
      theme: "chinese",
      color: "ivory",
      light: 75,
      plants: true,
      items: [
        { id: "g", collectionId: "forest", x: -2.5, z: -2.4, rot: 0 },
        { id: "h", collectionId: "pagoda", x: 1.8, z: 0, rot: 0 },
      ],
    },
    {
      id: "treasure",
      name: "珍奇收藏",
      theme: "egyptian",
      color: "sand",
      light: 75,
      plants: false,
      items: [
        { id: "i", collectionId: "pyramid", x: -2, z: -1, rot: 0 },
        { id: "j", collectionId: "bust", x: 2, z: 0.4, rot: 0 },
      ],
    },
  ],
};
let state;
try {
  state = JSON.parse(localStorage.getItem("muse-space-v1"));
  if (!state?.rooms?.length) state = null;
} catch {}
state ||= structuredClone(defaultState);
let collection = [...seedCollection],
  selectedId = null,
  filter = "all",
  moveMode = false,
  dirty = false,
  preview = false;
const themes = {
  european: {
    name: "帝国圣殿",
    label: "欧式",
    wall: 0xd9d7c9,
    floor: 0xddd9cb,
    column: 0xe8e3d4,
    metal: 0x96835e,
    wood: 0x6b705b,
  },
  chinese: {
    name: "东方宫阙",
    label: "中式",
    wall: 0xc1c5b0,
    floor: 0xbfc1aa,
    column: 0x65715b,
    metal: 0x9e8a58,
    wood: 0x605544,
  },
  egyptian: {
    name: "法老秘殿",
    label: "埃及式",
    wall: 0xd7c39f,
    floor: 0xd1ba8d,
    column: 0xdfcba1,
    metal: 0x9e7c48,
    wood: 0x8f7954,
  },
};
const colors = {
  ivory: { name: "暖石白", value: 0xd9d7c9 },
  sand: { name: "砂岩棕", value: 0xc6b08b },
  rose: { name: "暮玫瑰", value: 0xc6ada3 },
  sage: { name: "雾松绿", value: 0xa7b29e },
  slate: { name: "岩层灰", value: 0x87938e },
};
const room = () =>
  state.rooms.find((r) => r.id === state.activeRoom) || state.rooms[0];
let toastTimer;
function toast(msg) {
  $("#toast span").textContent = msg;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 3000);
}
function markDirty() {
  dirty = true;
  $("#save-status").textContent = "有未保存的修改";
}
function modal(html) {
  $("#modal-content").innerHTML = html;
  fillIcons($("#modal-content"));
  $("#modal").showModal();
}
$("#modal-close").onclick = () => $("#modal").close();
$("#modal").addEventListener("click", (e) => {
  if (e.target === $("#modal")) $("#modal").close();
});
let db;
const dbReady = new Promise((resolve) => {
  const request = indexedDB.open("muse-archive", 1);
  request.onupgradeneeded = () =>
    request.result.createObjectStore("media", { keyPath: "id" });
  request.onsuccess = () => {
    db = request.result;
    const r = db.transaction("media").objectStore("media").getAll();
    r.onsuccess = () => {
      r.result.forEach((m) =>
        collection.push({ ...m, src: URL.createObjectURL(m.blob) }),
      );
      resolve();
    };
    r.onerror = () => resolve();
  };
  request.onerror = () => resolve();
});
function persistMedia(data) {
  return new Promise((resolve, reject) => {
    if (!db) {
      reject(Error("浏览器不支持本地媒体存储"));
      return;
    }
    const t = db.transaction("media", "readwrite");
    t.objectStore("media").put(data);
    t.oncomplete = resolve;
    t.onerror = () => reject(t.error);
  });
}
function save() {
  try {
    localStorage.setItem("muse-space-v1", JSON.stringify(state));
    dirty = false;
    $("#save-status").textContent = "已保存至本机";
    toast("展馆已保存 · 下次回来，记忆还在这里");
  } catch {
    toast("本地存储不可用，请检查浏览器设置");
  }
}
$("#save-button").onclick = save;
function renderRooms() {
  $("#room-tabs").innerHTML = state.rooms
    .map(
      (r) =>
        `<button class="room-tab ${r.id === room().id ? "active" : ""}" data-room="${escapeHTML(r.id)}"><i>${icon(r.id === "main" ? "museum" : "folder")}</i>${escapeHTML(r.name)}</button>`,
    )
    .join("");
  $$("[data-room]").forEach(
    (b) =>
      (b.onclick = () => {
        state.activeRoom = b.dataset.room;
        selectedId = null;
        markDirty();
        updateRoomUI();
        buildRoom();
      }),
  );
}
function updateRoomUI() {
  renderRooms();
  const r = room(),
    t = themes[r.theme];
  $("#room-caption").textContent = r.name;
  $("#theme-caption").textContent = `${t.label} · ${t.name}`;
  $("#view-theme-name").textContent = t.name;
  $(".museum-name>div>span").textContent = state.name;
  $("#display-count").textContent = state.rooms.reduce(
    (a, r) => a + r.items.filter((i) => i.collectionId).length,
    0,
  );
  $$("[data-theme]").forEach((b) =>
    b.classList.toggle("selected", b.dataset.theme === r.theme),
  );
  $$("[data-color]").forEach((b) =>
    b.classList.toggle("selected", b.dataset.color === r.color),
  );
  $("#palette-name").textContent = colors[r.color].name;
  $("#light-slider").value = r.light;
  setLightLabel(r.light);
  $("#plant-toggle").classList.toggle("on", r.plants);
  $("#plant-toggle").setAttribute("aria-pressed", String(r.plants));
  renderCollection();
  updateSelectionUI();
}
function card(c) {
  const displayed = room().items.some((x) => x.collectionId === c.id);
  return `<article class="collection-card" tabindex="0" data-card="${escapeHTML(c.id)}"><div class="card-image ${c.type === "artifact" ? "artifact" : ""}">${c.type === "artifact" ? artifactSVG(c.kind) : c.type === "video" ? `<video src="${escapeHTML(c.src)}" muted preload="metadata"></video>` : `<img src="${escapeHTML(c.src)}" alt="${escapeHTML(c.name)}">`}<span class="card-tag"><i>${icon(c.type === "artifact" ? "diamond" : c.type === "video" ? "play" : "image")}</i>${c.type === "artifact" ? "数字藏品" : c.type === "video" ? "视频" : "影像"}${c.sample ? " · 示例" : ""}</span>${displayed ? '<span class="card-in-room">已布展</span>' : ""}</div><div class="card-info"><h3>${escapeHTML(c.name)}</h3><small><i>${icon("pin")}</i>${escapeHTML(c.location)}</small></div><button class="card-place" data-place="${escapeHTML(c.id)}">＋ 布展</button></article>`;
}
function bindCards(root) {
  root.querySelectorAll("[data-card]").forEach((e) => {
    e.onclick = () => showCollection(e.dataset.card);
    e.onkeydown = (ev) => {
      if (ev.key === "Enter") showCollection(e.dataset.card);
    };
  });
  root.querySelectorAll("[data-place]").forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        placeCollection(b.dataset.place);
      }),
  );
}
function renderCollection() {
  const list = collection.filter(
    (c) =>
      filter === "all" ||
      (filter === "photo" ? c.type !== "artifact" : c.type === "artifact"),
  );
  $("#collection-count").textContent = String(collection.length).padStart(
    2,
    "0",
  );
  $("#collection-grid").innerHTML =
    list.slice(0, 5).map(card).join("") +
    '<button class="collection-card upload-card" id="shelf-upload"><i>' +
    icon("plus") +
    "</i><b>收藏新的记忆</b><small>照片 / 视频 / 数字藏品</small></button>";
  bindCards($("#collection-grid"));
  $("#shelf-upload").onclick = () => $("#file-input").click();
  renderArchive();
}
function renderArchive() {
  const q = $("#archive-search").value.trim();
  $("#archive-grid").innerHTML =
    collection
      .filter((c) => (c.name + c.location).includes(q))
      .map(card)
      .join("") ||
    '<div class="empty-message">还没有找到这段记忆，试试其他关键词。</div>';
  bindCards($("#archive-grid"));
}
$("#archive-search").oninput = renderArchive;
$$("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      filter = b.dataset.filter;
      $$("[data-filter]").forEach((x) => x.classList.toggle("active", x === b));
      renderCollection();
    }),
);
function showCollection(id) {
  const c = collection.find((x) => x.id === id);
  if (!c) return;
  modal(
    `<div class="modal-eyebrow">${c.type === "artifact" ? "DIGITAL SOUVENIR" : "A MOMENT TO KEEP"}</div><h2>${escapeHTML(c.name)}</h2>${c.type === "artifact" ? `<div class="modal-artifact">${artifactSVG(c.kind)}</div>` : c.type === "video" ? `<video class="modal-media" src="${escapeHTML(c.src)}" controls autoplay></video>` : `<img class="modal-media" src="${escapeHTML(c.src)}" alt="${escapeHTML(c.name)}">`}<div class="artifact-detail"><span>收藏地点</span><b>${escapeHTML(c.location)}</b></div><div class="artifact-detail"><span>收藏时间</span><b>${escapeHTML(c.date)}</b></div>${c.sample ? "<p>这是用于体验策展的示例藏品。你可以上传自己的影像，让这座博物馆真正属于你。</p>" : ""}<div class="modal-actions"><button class="button" id="detail-close">继续浏览</button><button class="button primary" id="detail-place"><i data-icon="plus"></i>放入当前展馆</button></div>`,
  );
  $("#detail-close").onclick = () => $("#modal").close();
  $("#detail-place").onclick = () => {
    placeCollection(id);
    $("#modal").close();
  };
}
function placeCollection(id) {
  const r = room();
  if (selectedId) {
    const item = r.items.find((x) => x.id === selectedId);
    if (item) item.collectionId = id;
  } else {
    if (r.items.length >= 18) {
      toast("这个分馆已有 18 个展位，新建分馆继续收藏吧");
      return;
    }
    const n = r.items.length;
    r.items.push({
      id: crypto.randomUUID(),
      collectionId: id,
      x: Math.max(-4.8, Math.min(4.8, ((n % 4) - 1.5) * 2.5)),
      z: Math.min(3.5, 1 + Math.floor(n / 4)),
      rot: 0,
    });
    selectedId = r.items.at(-1).id;
  }
  markDirty();
  buildRoom();
  updateRoomUI();
  toast("藏品已放入展馆 · 可在「展位布置」中调整位置");
}
$("#add-room").onclick = () => {
  modal(
    '<div class="modal-eyebrow">A NEW ROOM FOR YOUR STORY</div><h2>给下一段故事，留一间房</h2><p>每个分馆都有独立的装修风格与展品布局。</p><form id="room-form"><label>分馆名称<input id="room-name" type="text" required maxlength="16" placeholder="例如：旅途中的小小奇遇"></label><label>初始风格<select id="room-style"><option value="european">古典艺廊 · 欧洲式</option><option value="chinese">东方雅集 · 中式</option><option value="egyptian">沙漠秘境 · 埃及式</option></select></label><div class="modal-actions"><button type="submit" class="button primary">创建分馆 <i data-icon="arrow"></i></button></div></form>',
  );
  $("#room-form").onsubmit = (e) => {
    e.preventDefault();
    const name = $("#room-name").value.trim();
    if (!name) return;
    const r = {
      id: crypto.randomUUID(),
      name,
      theme: $("#room-style").value,
      color: "ivory",
      light: 75,
      plants: true,
      items: [],
    };
    state.rooms.push(r);
    state.activeRoom = r.id;
    selectedId = null;
    markDirty();
    updateRoomUI();
    buildRoom();
    $("#modal").close();
    toast("新的分馆已为你开启");
  };
};
$("#rename-button").onclick = () => {
  modal(
    `<div class="modal-eyebrow">MAKE IT YOURS</div><h2>为博物馆起一个名字</h2><form id="rename-form"><label>博物馆名称<input id="museum-title" required maxlength="24" type="text" value="${escapeHTML(state.name)}"></label><div class="modal-actions"><button class="button primary" type="submit">保存名称</button></div></form>`,
  );
  $("#rename-form").onsubmit = (e) => {
    e.preventDefault();
    const name = $("#museum-title").value.trim();
    if (!name) return;
    state.name = name;
    markDirty();
    updateRoomUI();
    $("#modal").close();
  };
};
$$("[data-theme]").forEach(
  (b) =>
    (b.onclick = () => {
      room().theme = b.dataset.theme;
      room().color = room().theme === "egyptian" ? "sand" : "ivory";
      markDirty();
      updateRoomUI();
      buildRoom();
    }),
);
$$("[data-color]").forEach(
  (b) =>
    (b.onclick = () => {
      room().color = b.dataset.color;
      markDirty();
      updateRoomUI();
      buildRoom();
    }),
);
function setLightLabel(value) {
  $("#light-label").textContent =
    value < 40 ? "暮色微光" : value < 70 ? "柔和漫光" : "午后暖阳";
}
$("#light-slider").oninput = (e) => {
  room().light = Number(e.target.value);
  setLightLabel(room().light);
  updateLight();
  markDirty();
};
$("#plant-toggle").onclick = () => {
  room().plants = !room().plants;
  markDirty();
  updateRoomUI();
  buildRoom();
};
function setToolsOpen(open) {
  document.body.classList.toggle("tools-closed", !open);
  $("#toggle-tools").setAttribute("aria-expanded", String(open));
  $("#toggle-tools span").textContent = open ? "收起装修" : "装修展馆";
}
$("#toggle-tools").onclick = () =>
  setToolsOpen(document.body.classList.contains("tools-closed"));
function switchDesignTab(tab) {
  setToolsOpen(true);
  $$("[data-tab]").forEach((b) =>
    b.classList.toggle("active", b.dataset.tab === tab),
  );
  $("#space-tools").hidden = tab !== "space";
  $("#display-tools").hidden = tab !== "display";
}
$$("[data-tab]").forEach(
  (b) => (b.onclick = () => switchDesignTab(b.dataset.tab)),
);
function updateSelectionUI() {
  const item = room().items.find((x) => x.id === selectedId),
    c = collection.find((c) => c.id === item?.collectionId);
  $("#selected-type").textContent = item ? "已选中" : "未选择";
  $("#selected-item").innerHTML = item
    ? `<b>${escapeHTML(c?.name || "空白展位")}</b><span>${c?.type === "artifact" ? "数字藏品展台" : c ? "影像展架" : "等待一件珍藏"} · 点击下方藏品即可替换</span>`
    : "点击展馆中的任意展品，<br>开始布置它的位置。";
  for (const [id, key] of [
    ["position-x", "x"],
    ["position-z", "z"],
    ["rotation", "rot"],
  ]) {
    $("#" + id).disabled = !item;
    if (item) $("#" + id).value = item[key];
  }
  $("#remove-display").disabled = !item;
}
for (const [id, key] of [
  ["position-x", "x"],
  ["position-z", "z"],
  ["rotation", "rot"],
])
  $("#" + id).oninput = (e) => {
    const item = room().items.find((x) => x.id === selectedId);
    if (!item) return;
    item[key] = Number(e.target.value);
    const obj = itemGroups.get(item.id);
    obj.position.copy(exhibitionPosition(item));
    obj.rotation.y = THREE.MathUtils.degToRad(item.rot);
    updateHighlight();
    markDirty();
  };
$("#move-mode").onclick = () => {
  moveMode = !moveMode;
  $("#move-mode").classList.toggle("active", moveMode);
  $("#move-mode").innerHTML =
    "<i>" +
    icon("move") +
    "</i>" +
    (moveMode ? "正在布置 · 点击结束" : "开启拖动布置");
  $("#scene-instructions span").textContent = moveMode
    ? "拖动展位移动 · 点击选择展品"
    : "拖动环顾 · WASD / 方向键行走 · 点击展品";
};
$("#add-pedestal").onclick = () => {
  if (room().items.length >= 18) {
    toast("展位数量已达上限，请新建分馆");
    return;
  }
  room().items.push({
    id: crypto.randomUUID(),
    collectionId: null,
    x: 0,
    z: 3,
    rot: 0,
  });
  selectedId = room().items.at(-1).id;
  markDirty();
  buildRoom();
  updateRoomUI();
  toast("空白展位已添加 · 从藏品库挑选你的珍藏");
};
$("#remove-display").onclick = () => {
  if (!selectedId) return;
  room().items = room().items.filter((i) => i.id !== selectedId);
  selectedId = null;
  markDirty();
  buildRoom();
  updateRoomUI();
  toast("展位已移除，藏品仍保留在藏品库中");
};
function setPreview(value) {
  preview = value;
  document.body.classList.toggle("preview-mode", value);
  $("#preview-button").innerHTML =
    "<i>" +
    icon(value ? "edit" : "eye") +
    "</i>" +
    (value ? "返回编辑" : "游客视角");
  selectedId = null;
  updateSelectionUI();
  updateHighlight();
  if (value) {
    topView = false;
    resetEntrance();
  }
  requestAnimationFrame(resizeScene);
}
$("#preview-button").onclick = () => setPreview(!preview);
$("#exit-preview").onclick = () => setPreview(false);
function navigate(page) {
  if (preview) setPreview(false);
  for (const name of ["studio", "collection", "explore"])
    $("#" + name + "-page").hidden = name !== page;
  $$("[data-page]").forEach((b) =>
    b.classList.toggle("active", b.dataset.page === page),
  );
  if (page === "studio") requestAnimationFrame(resizeScene);
  if (page === "explore") renderExplore();
  if (page === "collection") renderArchive();
}
$$("[data-page]").forEach((b) => (b.onclick = () => navigate(b.dataset.page)));
$$("[data-back]").forEach((b) => (b.onclick = () => navigate("studio")));
$("#help-button").onclick = () =>
  modal(
    '<div class="modal-eyebrow">WELCOME TO YOUR MUSEUM</div><h2>一座关于你的博物馆</h2><p>① 点击「步入殿堂」，使用 WASD、方向键或屏幕箭头行走；拖动画面环顾。</p><p>② 点击「装修展馆」调整建筑、配色和光线。布展时可切换俯视图，选中展品后用滑杆或拖动模式移动展位。</p><p>③ 上传照片与视频，在藏品卡片点击「布展」；选中展位时会替换该展位，否则会添加新展位。</p><p>④ 创建独立分馆，收藏不同主题的故事。完成后点击「保存展馆」。</p><div class="view-hint">当前为本地原型。布局保存在此浏览器，上传媒体保存在 IndexedDB；清除浏览器数据会移除它们。游客视角是本机预览，尚未开放公开分享或账号同步。</div>',
  );
$("#profile-button").onclick = () =>
  modal(
    `<div class="modal-eyebrow">YOUR PERSONAL SPACE</div><h2>${escapeHTML(state.name)}</h2><p>你的故事由你策展。当前拥有 ${state.rooms.length} 个分馆和 ${collection.length} 件藏品。</p><div class="view-hint">当前为本地访客空间，不需要登录。跨设备同步、公开分享和实际打卡领取将在后续接入。</div>`,
  );
for (const id of ["upload-button", "archive-upload"])
  $("#" + id).onclick = () => $("#file-input").click();
$("#file-input").onchange = async (e) => {
  let count = 0;
  for (const file of e.target.files) {
    if (!/^image\/|^video\//.test(file.type)) {
      toast("请选择图片或视频文件");
      continue;
    }
    if (file.size > 40 * 1024 * 1024) {
      toast("单个文件请小于 40MB");
      continue;
    }
    const media = {
      id: crypto.randomUUID(),
      name: file.name.replace(/\.[^.]+$/, ""),
      type: file.type.startsWith("video") ? "video" : "photo",
      location: "我的私人收藏",
      date: new Date().toLocaleDateString("zh-CN"),
      blob: file,
    };
    try {
      await persistMedia(media);
      collection.push({ ...media, src: URL.createObjectURL(file) });
      count++;
    } catch {
      toast("媒体保存失败，请检查浏览器存储空间");
    }
  }
  e.target.value = "";
  renderCollection();
  if (count) toast(`已收藏 ${count} 段新记忆 · 点击「布展」放入展馆`);
};
const destinations = [
  {
    name: "罗马 · 永恒之城",
    description: "漫步古老街巷，把古典文明的轮廓带回自己的收藏馆。",
    kind: "vase",
    id: "vase",
  },
  {
    name: "杭州 · 东方雅集",
    description: "在湖山与檐角之间，收藏一座属于旅途的东方琉璃塔。",
    kind: "pagoda",
    id: "pagoda",
  },
  {
    name: "吉萨 · 沙漠回响",
    description: "让光与沙留下的故事，成为你的博物馆中一件珍藏。",
    kind: "pyramid",
    id: "pyramid",
  },
];
function renderExplore() {
  $("#explore-grid").innerHTML = destinations
    .map(
      (d, i) =>
        `<article class="destination-card"><div class="destination-art">${artifactSVG(d.kind)}</div><div class="destination-info"><div class="eyebrow">LOCATION EXCLUSIVE · 0${i + 1}</div><h3>${d.name}</h3><p>${d.description}</p><button class="button" data-checkin="${i}"><i>${icon("pin")}</i>体验打卡流程</button></div></article>`,
    )
    .join("");
  $$("[data-checkin]").forEach(
    (b) =>
      (b.onclick = () => {
        const d = destinations[Number(b.dataset.checkin)];
        modal(
          `<div class="modal-eyebrow">A SOUVENIR FROM THE WORLD</div><h2>${d.name}</h2><div class="modal-artifact">${artifactSVG(d.kind)}</div><div class="view-hint">这是打卡领取的概念演示，不会核验实际位置。正式领取将需要到达指定地点并完成线下验证。</div><div class="modal-actions"><button class="button primary" id="demo-checkin">体验领取与布展 <i data-icon="arrow"></i></button></div>`,
        );
        $("#demo-checkin").onclick = () => {
          $("#modal").close();
          navigate("studio");
          selectedId = null;
          placeCollection(d.id);
        };
      }),
  );
}
// A locally rendered, original architectural gallery. All geometry is editable.
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe9e9e3);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
$("#scene").appendChild(renderer.domElement);
const visitorCamera = new THREE.PerspectiveCamera(62, 1.6, 0.1, 100);
const planCamera = new THREE.OrthographicCamera(-22, 22, 20, -20, 0.1, 100);
let camera = visitorCamera,
  zoom = 1,
  topView = false,
  lookYaw = 0,
  lookPitch = 0.085;
const walkPosition = new THREE.Vector3(0, 3.2, 13);
const ambient = new THREE.AmbientLight(0xfffae9, 1.7);
scene.add(ambient);
const sun = new THREE.DirectionalLight(0xfff2d3, 3.7);
sun.position.set(-3, 10, 8);
sun.target.position.set(0, 0, -10);
scene.add(sun.target);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -18,
  right: 18,
  top: 24,
  bottom: -24,
  near: 1,
  far: 50,
});
sun.shadow.bias = -0.001;
sun.shadow.normalBias = 0.035;
sun.shadow.radius = 4;
scene.add(sun);
const fill = new THREE.DirectionalLight(0xe9efee, 1.1);
fill.position.set(1, 5, -19);
scene.add(fill);
let architecture = new THREE.Group();
scene.add(architecture);
const itemGroups = new Map(),
  textureCache = new Map();
let selectionRing;
const mat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.78, ...extra });
function mesh(geo, material, parent = architecture, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function box(w, h, d, material, parent = architecture, x = 0, y = 0, z = 0) {
  return mesh(new THREE.BoxGeometry(w, h, d), material, parent, x, y, z);
}
function cylinder(rt, rb, h, material, parent, x, y, z, segments = 32) {
  return mesh(
    new THREE.CylinderGeometry(rt, rb, h, segments),
    material,
    parent,
    x,
    y,
    z,
  );
}
function stoneTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#e1dccd";
  ctx.fillRect(0, 0, 256, 256);
  let seed = 5;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 6000; i++) {
    ctx.fillStyle = `rgba(${rand() > 0.5 ? "90,84,63" : "255,251,230"},${rand() * 0.055})`;
    ctx.fillRect(rand() * 256, rand() * 256, rand() * 4 + 1, rand() * 4 + 1);
  }
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(rand() * 256, 0);
    ctx.bezierCurveTo(rand() * 256, 85, rand() * 256, 160, rand() * 256, 256);
    ctx.strokeStyle = "#bcb59b25";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const stoneMap = stoneTexture();
function archShape(w, h) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(-w / 2, h - w / 2);
  s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true);
  s.lineTo(w / 2, 0);
  s.closePath();
  return s;
}
function archFrame(w, h, thickness, material, x, z) {
  const s = archShape(w, h);
  const hole = new THREE.Path();
  hole.moveTo(-w / 2 + thickness, 0);
  hole.lineTo(w / 2 - thickness, 0);
  hole.lineTo(w / 2 - thickness, h - w / 2);
  hole.absarc(0, h - w / 2, w / 2 - thickness, 0, Math.PI, false);
  hole.lineTo(-w / 2 + thickness, 0);
  s.holes.push(hole);
  const obj = mesh(
    new THREE.ExtrudeGeometry(s, { depth: 0.15, bevelEnabled: false }),
    material,
    architecture,
    x,
    0.14,
    z,
  );
  return obj;
}
function buildColumn(x, z, t) {
  const g = new THREE.Group();
  architecture.add(g);
  g.position.set(x, 0, z);
  const stone = mat(t.column, { map: stoneMap }),
    accent = mat(t.metal, { metalness: 0.3 });
  if (room().theme === "chinese") {
    box(0.48, 0.18, 0.48, mat(0x70765f), g, 0, 0.13, 0);
    cylinder(0.16, 0.18, 3.7, mat(t.wood), g, 0, 2, 0);
    box(0.58, 0.17, 0.48, stone, g, 0, 3.93, 0);
    box(0.7, 0.15, 0.48, stone, g, 0, 4.08, 0);
    box(0.5, 0.14, 0.7, stone, g, 0, 4.21, 0);
  } else {
    box(0.68, 0.16, 0.68, stone, g, 0, 0.12, 0);
    box(0.55, 0.1, 0.55, stone, g, 0, 0.24, 0);
    cylinder(0.25, 0.29, 0.19, stone, g, 0, 0.38, 0);
    cylinder(0.19, 0.23, 3.05, stone, g, 0, 1.97, 0);
    if (room().theme === "european") {
      for (let n = 0; n < 12; n++) {
        const a = (n * Math.PI) / 6;
        cylinder(
          0.02,
          0.026,
          2.8,
          mat(t.column),
          g,
          Math.cos(a) * 0.215,
          1.97,
          Math.sin(a) * 0.215,
          8,
        );
      }
    }
    cylinder(0.29, 0.22, 0.2, stone, g, 0, 3.58, 0);
    cylinder(0.34, 0.29, 0.16, stone, g, 0, 3.75, 0);
    box(0.72, 0.18, 0.72, stone, g, 0, 3.93, 0);
    if (room().theme === "egyptian") {
      cylinder(0.36, 0.2, 0.25, accent, g, 0, 3.66, 0);
      for (let n = 0; n < 3; n++)
        cylinder(0.215, 0.215, 0.035, accent, g, 0, 1 + n * 0.8, 0);
    }
  }
}
function plant(x, z) {
  const g = new THREE.Group();
  architecture.add(g);
  g.position.set(x, 0, z);
  cylinder(0.3, 0.24, 0.5, mat(0xc6c2a8), g, 0, 0.33, 0);
  cylinder(0.28, 0.28, 0.04, mat(0x4e5440), g, 0, 0.6, 0);
  const leaf = mat(0x637653, { side: THREE.DoubleSide });
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4,
      high = 0.6 + (i % 5) * 0.19;
    const stem = cylinder(
      0.012,
      0.015,
      high,
      mat(0x65704b),
      g,
      Math.sin(a) * 0.13,
      0.59 + high / 2,
      Math.cos(a) * 0.13,
      5,
    );
    stem.rotation.z = Math.sin(a) * 0.2;
    const l = mesh(
      new THREE.SphereGeometry(0.18, 8, 8),
      leaf,
      g,
      Math.sin(a) * 0.34,
      0.75 + high,
      Math.cos(a) * 0.34,
    );
    l.scale.set(0.6, 2.2, 0.24);
    l.rotation.set(Math.cos(a) * 0.6, a, Math.sin(a) * 0.6);
  }
}
function clearGroup(group) {
  const disposeMaterials = new Set();
  group.traverse((o) => {
    if (o.isMesh) {
      o.geometry.dispose();
      if (Array.isArray(o.material))
        o.material.forEach((m) => disposeMaterials.add(m));
      else disposeMaterials.add(o.material);
    }
  });
  disposeMaterials.forEach((m) => m.dispose());
  group.clear();
}
// The grand hall shares one layout coordinate system with the existing editor.
const exhibitionPosition = (item) =>
  new THREE.Vector3(item.x * 1.6, 0, item.z * 2.5 - 6);
let ceilingGroup;
function galleryBanner(x, z, t) {
  const darkCloth =
    room().theme === "chinese"
      ? 0x773d2d
      : room().theme === "egyptian"
        ? 0x2c5c61
        : 0x63302d;
  const cloth = mat(darkCloth, { side: THREE.DoubleSide, roughness: 1 });
  box(1.4, 3.6, 0.05, cloth, architecture, x, 6.25, z);
  const edge = mat(t.metal, { metalness: 0.65, roughness: 0.38 });
  for (const dx of [-0.62, 0.62])
    box(0.025, 3.5, 0.025, edge, architecture, x + dx, 6.25, z + 0.05);
  box(1.65, 0.1, 0.12, edge, architecture, x, 8.08, z);
  const crest = mesh(
    new THREE.TorusGeometry(0.34, 0.025, 8, 48),
    edge,
    architecture,
    x,
    6.5,
    z + 0.08,
  );
  const star = mesh(
    new THREE.OctahedronGeometry(0.21, 0),
    edge,
    architecture,
    x,
    6.5,
    z + 0.09,
  );
  star.scale.set(0.5, 1.7, 0.15);
  box(0.022, 0.5, 0.025, edge, architecture, x, 5.85, z + 0.08);
  const pennant = new THREE.Shape();
  pennant.moveTo(-0.7, 0);
  pennant.lineTo(0.7, 0);
  pennant.lineTo(0, -0.6);
  pennant.closePath();
  mesh(new THREE.ShapeGeometry(pennant), cloth, architecture, x, 4.47, z);
}
function vaultedRib(z, material, parent = architecture) {
  const pts = [];
  for (let n = 0; n <= 40; n++) {
    const a = (n / 40) * Math.PI;
    pts.push(new THREE.Vector3(6.8 * Math.cos(a), 7.5 + 4 * Math.sin(a), z));
  }
  mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(pts),
      48,
      0.095,
      8,
      false,
    ),
    material,
    parent,
  );
}
function chandelier(z, t) {
  const g = new THREE.Group();
  ceilingGroup.add(g);
  g.position.set(0, 7.7, z);
  const bronze = mat(t.metal, { metalness: 0.8, roughness: 0.32 });
  const chain = cylinder(0.035, 0.035, 3.1, bronze, g, 0, 1.7, 0, 8);
  for (const radius of [1.35, 0.95]) {
    const ring = mesh(
      new THREE.TorusGeometry(radius, 0.065, 8, 64),
      bronze,
      g,
      0,
      radius === 1.35 ? 0 : 0.35,
      0,
    );
    ring.rotation.x = Math.PI / 2;
  }
  const candle = mat(0xe8d0a5, { emissive: 0xffbb50, emissiveIntensity: 2.7 });
  for (let n = 0; n < 10; n++) {
    const a = (n / 10) * Math.PI * 2,
      x = Math.cos(a) * 1.35,
      y = Math.sin(a) * 1.35;
    const arm = cylinder(0.03, 0.03, 0.65, bronze, g, x, 0.25, y, 8);
    cylinder(0.1, 0.12, 0.07, bronze, g, x, 0.56, y, 12);
    cylinder(0.036, 0.036, 0.23, mat(0xe4d6b6), g, x, 0.69, y, 8);
    const flame = mesh(
      new THREE.SphereGeometry(0.06, 8, 8),
      candle,
      g,
      x,
      0.86,
      y,
    );
    flame.scale.y = 1.9;
  }
  for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
    const points = [
      new THREE.Vector3(0, 1.6, 0),
      new THREE.Vector3(Math.cos(a) * 0.6, 0.75, Math.sin(a) * 0.6),
      new THREE.Vector3(Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35),
    ];
    mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(points),
        12,
        0.025,
        6,
        false,
      ),
      bronze,
      g,
    );
  }
  architecture.add(
    new THREE.PointLight(0xffc474, 85, 22, 2).translateY(7).translateZ(z),
  );
}
function monumentalArch(x, z, width, height, stone, gold) {
  mesh(
    new THREE.ShapeGeometry(archShape(width, height)),
    mat(0x28352f, { roughness: 0.7 }),
    architecture,
    x,
    0.2,
    z,
  );
  archFrame(width + 0.5, height + 0.35, 0.23, stone, x, z + 0.06);
  archFrame(width - 0.2, height - 0.12, 0.045, gold, x, z + 0.25);
}
function guardian(x, z, t) {
  const g = new THREE.Group();
  architecture.add(g);
  g.position.set(x, 0, z);
  g.scale.setScalar(2.35);
  const stone = mat(t.column, { map: stoneMap });
  box(1, 0.4, 0.85, stone, g, 0, 0.2, 0);
  box(0.85, 0.5, 0.75, stone, g, 0, 0.6, 0);
  buildArtifact("bust", g, 0.88);
  const robe = mesh(new THREE.ConeGeometry(0.42, 1.05, 8), stone, g, 0, 1.3, 0);
  robe.scale.z = 0.7;
}
function buildRoom() {
  clearGroup(architecture);
  itemGroups.clear();
  selectionRing = null;
  const r = room(),
    t = themes[r.theme],
    wallColor = r.color === "ivory" ? t.wall : colors[r.color].value;
  const base = new THREE.Color(wallColor).multiplyScalar(0.59);
  const wall = mat(base, { map: stoneMap }),
    stone = mat(new THREE.Color(t.column).multiplyScalar(0.78), {
      map: stoneMap,
    });
  const gold = mat(t.metal, { metalness: 0.76, roughness: 0.34 }),
    dark = mat(t.wood);
  scene.background = new THREE.Color(0x141d1b);
  scene.fog = new THREE.Fog(0x202622, 36, 74);
  ceilingGroup = new THREE.Group();
  ceilingGroup.name = "vault";
  architecture.add(ceilingGroup);
  // Thirty-six metres of nave, flanked by two exhibition aisles.
  box(22.2, 0.4, 36.4, stone, architecture, 0, -0.2, -4);
  for (let x = 0; x < 11; x++)
    for (let z = 0; z < 18; z++) {
      const c = new THREE.Color((x + z) % 2 ? 0x686d5d : 0xa9a997);
      if (r.theme === "egyptian") c.lerp(new THREE.Color(0xc4ab7c), 0.5);
      if (r.theme === "chinese") c.lerp(new THREE.Color(0x716d5c), 0.25);
      box(
        1.975,
        0.04,
        1.975,
        mat(c, { map: stoneMap, roughness: 0.36, metalness: 0.08 }),
        architecture,
        x * 2 - 10,
        0.02,
        z * 2 - 21,
      );
    }
  const carpet = mat(
    r.theme === "chinese"
      ? 0x783e2d
      : r.theme === "egyptian"
        ? 0x285d60
        : 0x652d2b,
    { roughness: 1 },
  );
  box(3.2, 0.025, 29, carpet, architecture, 0, 0.07, -0.5);
  for (const x of [-1.43, 1.43])
    box(0.035, 0.028, 29, gold, architecture, x, 0.08, -0.5);
  for (const z of [-11, -3, 5, 11]) {
    const motif = mesh(
      new THREE.RingGeometry(0.43, 0.46, 4),
      gold,
      architecture,
      0,
      0.085,
      z,
    );
    motif.rotation.x = -Math.PI / 2;
    motif.rotation.z = Math.PI / 4;
  }
  for (const x of [-10.9, 10.9]) {
    box(0.36, 10, 36, wall, architecture, x, 5, -4);
    box(0.6, 0.45, 36, stone, architecture, x, 0.22, -4);
    box(0.6, 0.25, 36, stone, architecture, x, 8.7, -4);
  }
  box(22, 12, 0.4, wall, architecture, 0, 6, -22);
  // The high sanctuary wall is the focal point of the entry view.
  monumentalArch(0, -21.7, 6.4, 10.5, stone, gold);
  for (const x of [-8.2, 8.2]) monumentalArch(x, -21.68, 3.1, 7.2, stone, gold);
  const halo = mesh(
    new THREE.TorusGeometry(1.6, 0.045, 10, 96),
    gold,
    architecture,
    0,
    6.5,
    -21.2,
  );
  mesh(
    new THREE.CircleGeometry(1.5, 64),
    mat(0x46645d, { emissive: 0x4a6e60, emissiveIntensity: 0.55 }),
    architecture,
    0,
    6.5,
    -21.28,
  );
  const rays = mat(0xc0ab70, { metalness: 0.6 });
  for (let n = 0; n < 16; n++) {
    const a = (n / 16) * Math.PI * 2;
    const ray = box(
      0.035,
      0.45,
      0.04,
      rays,
      architecture,
      Math.sin(a) * 1.94,
      6.5 + Math.cos(a) * 1.94,
      -21.15,
    );
    ray.rotation.z = -a;
  }
  // Clerestory windows and side recesses bring rhythm and daylight to the long hall.
  const glass = mat(0x91a699, {
    emissive: 0x91b4a6,
    emissiveIntensity: 0.52,
    roughness: 0.5,
    side: THREE.DoubleSide,
  });
  for (const side of [-1, 1])
    for (const z of [-17, -9, -1, 7]) {
      const recess = new THREE.Group();
      architecture.add(recess);
      recess.position.set(side * 10.68, 0.7, z);
      recess.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
      const aperture = mesh(
        new THREE.ShapeGeometry(archShape(2.8, 6.8)),
        mat(0x293630),
        recess,
        0,
        0,
        0,
      );
      const shape = archShape(1.9, 3.8);
      const window = mesh(
        new THREE.ShapeGeometry(shape),
        glass,
        recess,
        0,
        2.7,
        0.06,
      );
      window.castShadow = false;
      box(0.065, 3.65, 0.05, gold, recess, 0, 4.5, 0.13);
      for (const y of [3.65, 4.75, 5.85])
        box(1.92, 0.05, 0.05, gold, recess, 0, y, 0.13);
      box(3.1, 0.2, 0.25, stone, recess, 0, 0.05, 0.1);
      box(0.16, 6.5, 0.2, stone, recess, -1.52, 3.3, 0.08);
      box(0.16, 6.5, 0.2, stone, recess, 1.52, 3.3, 0.08);
      const upper = mesh(
        new THREE.TorusGeometry(1.53, 0.09, 8, 40, Math.PI),
        stone,
        recess,
        0,
        5.26,
        0.08,
      );
    }
  // Giant columns and transverse arches define human scale.
  for (const z of [-18, -10, -2, 6, 13])
    for (const x of [-6.8, 6.8]) {
      const countBefore = architecture.children.length;
      buildColumn(x, z, t);
      const column = architecture.children[countBefore];
      column.scale.set(2.1, 1.88, 2.1);
      if (r.theme === "european") {
        galleryBanner(x + Math.sign(x) * 0.06, z + 0.8, t);
      }
      if (r.theme === "egyptian") {
        for (let n = 0; n < 3; n++)
          cylinder(0.47, 0.47, 0.07, gold, architecture, x, 2 + n * 1.5, z);
      }
      if (r.theme === "chinese") {
        box(2.1, 0.28, 1.4, dark, architecture, x, 8, z);
        box(1.5, 0.25, 2, dark, architecture, x, 7.7, z);
      }
    }
  if (r.theme === "european") {
    const vertices = [],
      indices = [];
    for (let n = 0; n <= 40; n++) {
      const a = (n / 40) * Math.PI;
      for (const z of [-22, 14])
        vertices.push(6.8 * Math.cos(a), 7.5 + 4 * Math.sin(a), z);
      if (n < 40) {
        const k = n * 2;
        indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const vault = new THREE.BufferGeometry();
    vault.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3),
    );
    vault.setIndex(indices);
    vault.computeVertexNormals();
    const roof = mesh(
      vault,
      mat(0x465048, { map: stoneMap, side: THREE.DoubleSide }),
      ceilingGroup,
    );
    roof.castShadow = false;
    for (const z of [-21, -13, -5, 3, 11]) vaultedRib(z, gold, ceilingGroup);
    box(0.065, 0.07, 36, gold, ceilingGroup, 0, 11.51, -4);
    for (const side of [-1, 1])
      for (const z of [-17, -9, -1, 7]) {
        const crown = mesh(
          new THREE.OctahedronGeometry(0.17),
          gold,
          ceilingGroup,
          side * 4.6,
          10.47,
          z,
        );
        crown.scale.set(1, 0.7, 1);
      }
  } else if (r.theme === "chinese") {
    box(22, 0.2, 36, mat(0x353c30), ceilingGroup, 0, 9.7, -4);
    for (const z of [-21, -17, -13, -9, -5, -1, 3, 7, 11]) {
      box(22, 0.24, 0.35, dark, ceilingGroup, 0, 9.2, z);
      box(14, 0.34, 0.52, dark, ceilingGroup, 0, 8.3, z);
    }
    for (const x of [-8, -4, 0, 4, 8])
      box(0.18, 0.14, 36, gold, ceilingGroup, x, 9.3, -4);
    for (const z of [-14, -5, 4])
      for (const x of [-4, 4]) {
        const lantern = mat(0xc09557, {
          emissive: 0xd99f3a,
          emissiveIntensity: 0.65,
        });
        cylinder(0.37, 0.37, 0.88, lantern, ceilingGroup, x, 7.7, z, 12);
        cylinder(0.42, 0.42, 0.08, dark, ceilingGroup, x, 8.18, z, 12);
        cylinder(0.42, 0.42, 0.08, dark, ceilingGroup, x, 7.24, z, 12);
        cylinder(0.02, 0.02, 0.9, gold, ceilingGroup, x, 8.65, z, 8);
      }
  } else {
    box(22, 0.35, 36, mat(0x55513b), ceilingGroup, 0, 9.8, -4);
    for (const z of [-20, -12, -4, 4, 12])
      box(22, 0.8, 0.7, stone, ceilingGroup, 0, 8.55, z);
    for (const x of [-8, -4, 0, 4, 8])
      box(0.08, 0.06, 36, gold, ceilingGroup, x, 9.59, -4);
    for (const z of [-18, -10, -2, 6]) {
      const medallion = mesh(
        new THREE.CircleGeometry(1.15, 48),
        gold,
        ceilingGroup,
        0,
        9.55,
        z,
      );
      medallion.rotation.x = Math.PI / 2;
    }
  }
  // Monumental staircase and a gilded winged relic at the end of the nave.
  for (let n = 0; n < 6; n++) {
    box(
      7.4,
      0.24,
      5 - n * 0.48,
      stone,
      architecture,
      0,
      0.12 + n * 0.24,
      -18.9 - n * 0.24,
    );
    box(
      7.4,
      0.035,
      0.055,
      gold,
      architecture,
      0,
      0.24 + n * 0.24,
      -16.4 - n * 0.48,
    );
  }
  const plinth = new THREE.Group();
  architecture.add(plinth);
  plinth.position.set(0, 1.48, -19.6);
  box(2.4, 0.22, 1.9, stone, plinth, 0, 0.11, 0);
  box(1.65, 1, 1.4, stone, plinth, 0, 0.68, 0);
  box(1.9, 0.15, 1.65, gold, plinth, 0, 1.25, 0);
  const relic = mesh(
    new THREE.IcosahedronGeometry(0.61, 1),
    gold,
    plinth,
    0,
    2.27,
    0,
  );
  relic.scale.set(0.8, 1.2, 0.7);
  for (const side of [-1, 1]) {
    const wing = new THREE.Shape();
    wing.moveTo(0, 0);
    wing.quadraticCurveTo(side * 1.65, 1.6, side * 1.8, 2.1);
    wing.lineTo(side * 1.3, 0.58);
    wing.lineTo(side * 0.96, 0.95);
    wing.lineTo(side * 0.62, 0.32);
    wing.closePath();
    mesh(
      new THREE.ExtrudeGeometry(wing, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.035,
        bevelSegments: 1,
      }),
      gold,
      plinth,
      side * 0.4,
      1.9,
      0,
    );
  }
  guardian(-4.6, -17.4, t);
  guardian(4.6, -17.4, t);
  for (const z of [-13, -3, 7]) chandelier(z, t);
  // Bronze braziers provide warm pools of light beneath the cool vaulted stone.
  const flameMat = mat(0xffc46d, { emissive: 0xff942d, emissiveIntensity: 3 });
  for (const x of [-5, 5])
    for (const z of [-14, -4, 6]) {
      cylinder(0.36, 0.49, 0.2, stone, architecture, x, 0.15, z);
      cylinder(0.08, 0.16, 1.45, gold, architecture, x, 0.96, z);
      cylinder(0.38, 0.1, 0.28, gold, architecture, x, 1.8, z);
      const flame = mesh(
        new THREE.SphereGeometry(0.17, 10, 8),
        flameMat,
        architecture,
        x,
        2.04,
        z,
      );
      flame.scale.set(0.65, 1.8, 0.65);
    }
  // Deliberately subtle volumetric rays; geometry remains the focus.
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xc3d8c3,
    transparent: true,
    opacity: 0.035,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  for (const z of [-14, -5, 4]) {
    const beam = mesh(
      new THREE.ConeGeometry(2.2, 11, 24, 1, true),
      beamMat,
      ceilingGroup,
      -3,
      5,
      z,
    );
    beam.rotation.z = -0.45;
    beam.castShadow = false;
    beam.receiveShadow = false;
  }
  if (r.plants)
    for (const x of [-9, 9])
      for (const z of [-15, -5, 5]) {
        const before = architecture.children.length;
        plant(x, z);
        architecture.children[before].scale.setScalar(1.55);
      }
  for (const item of r.items) buildDisplay(item, t);
  ceilingGroup.visible = !topView;
  updateLight();
  updateHighlight();
  $("#loading").classList.add("done");
}

function photoTexture(src) {
  if (textureCache.has(src)) return textureCache.get(src);
  const tex = new THREE.TextureLoader().load(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(src, tex);
  return tex;
}
function buildDisplay(item, t) {
  const g = new THREE.Group();
  g.userData.itemId = item.id;
  g.position.copy(exhibitionPosition(item));
  g.scale.setScalar(1.35);
  g.rotation.y = THREE.MathUtils.degToRad(item.rot);
  architecture.add(g);
  itemGroups.set(item.id, g);
  const c = collection.find((c) => c.id === item.collectionId),
    stone = mat(t.column, { map: stoneMap }),
    metal = mat(t.metal, { metalness: 0.45, roughness: 0.4 });
  if (c?.type === "photo" || c?.type === "video") {
    box(1.85, 0.12, 0.55, stone, g, 0, 0.14, 0);
    box(0.09, 1.25, 0.09, metal, g, -0.67, 0.83, 0);
    box(0.09, 1.25, 0.09, metal, g, 0.67, 0.83, 0);
    box(2.12, 1.62, 0.12, mat(0x686c55), g, 0, 1.72, 0);
    box(2.02, 1.51, 0.06, metal, g, 0, 1.72, 0.077);
    box(1.9, 1.39, 0.032, mat(0xe9e3cc), g, 0, 1.72, 0.115);
    let tex;
    if (c.type === "video") {
      let video = videoElements.get(c.id);
      if (!video) {
        video = document.createElement("video");
        video.src = c.src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.play().catch(() => {});
        videoElements.set(c.id, video);
      }
      tex = new THREE.VideoTexture(video);
      tex.colorSpace = THREE.SRGBColorSpace;
    } else tex = photoTexture(c.src);
    const painting = mesh(
      new THREE.PlaneGeometry(1.74, 1.22),
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 1,
        side: THREE.DoubleSide,
      }),
      g,
      0,
      1.72,
      0.139,
    );
    box(0.52, 0.14, 0.025, mat(0xebe6d3), g, 0, 0.54, 0.29);
  } else {
    box(1.2, 0.09, 1.2, metal, g, 0, 0.12, 0);
    box(1.12, 0.12, 1.12, stone, g, 0, 0.22, 0);
    box(1.02, 1.02, 1.02, stone, g, 0, 0.79, 0);
    box(1.17, 0.09, 1.17, stone, g, 0, 1.34, 0);
    box(0.35, 0.12, 0.025, metal, g, 0, 1.02, 0.53);
    if (c) buildArtifact(c.kind, g, 1.4);
    else {
      const tor = mesh(
        new THREE.TorusGeometry(0.17, 0.025, 8, 32),
        metal,
        g,
        0,
        1.47,
        0,
      );
      tor.rotation.x = -Math.PI / 2;
    }
  }
}
const videoElements = new Map();
function buildArtifact(kind, g, base) {
  const gold = mat(0xb69a5e, { metalness: 0.66, roughness: 0.37 });
  if (kind === "vase") {
    const points = [
      [0.17, 0],
      [0.2, 0.08],
      [0.3, 0.18],
      [0.39, 0.38],
      [0.4, 0.55],
      [0.29, 0.75],
      [0.12, 0.85],
      [0.1, 1.05],
      [0.18, 1.08],
      [0.18, 1.15],
    ].map((p) => new THREE.Vector2(...p));
    mesh(new THREE.LatheGeometry(points, 40), gold, g, 0, base, 0);
    for (const s of [-1, 1]) {
      const handle = mesh(
        new THREE.TorusGeometry(0.23, 0.043, 10, 32, Math.PI * 1.5),
        gold,
        g,
        s * 0.32,
        base + 0.62,
        0,
      );
      handle.rotation.z = s < 0 ? Math.PI / 4 : Math.PI * 0.75;
    }
    for (const h of [0.16, 0.71, 1.08])
      cylinder(
        h > 1 ? 0.185 : 0.31,
        h > 1 ? 0.185 : 0.31,
        0.025,
        mat(0x8e7340, { metalness: 0.5 }),
        g,
        0,
        base + h,
        0,
      );
  } else if (kind === "pagoda") {
    const roofMat = mat(0x536b50, { metalness: 0.12 }),
      wood = mat(0x9c8051);
    box(0.68, 0.06, 0.68, wood, g, 0, base + 0.03, 0);
    for (let n = 0; n < 3; n++) {
      const y = base + 0.14 + n * 0.32,
        sz = 0.67 - n * 0.13;
      box(sz * 0.68, 0.27, sz * 0.68, wood, g, 0, y + 0.1, 0);
      for (const x of [-1, 1])
        for (const z of [-1, 1])
          cylinder(
            0.024,
            0.024,
            0.29,
            gold,
            g,
            x * sz * 0.27,
            y + 0.1,
            z * sz * 0.27,
            8,
          );
      const roof = mesh(
        new THREE.CylinderGeometry(0.07, sz * 0.85, 0.23, 4),
        roofMat,
        g,
        0,
        y + 0.33,
        0,
      );
      roof.rotation.y = Math.PI / 4;
      const brim = box(sz * 1.1, 0.035, sz * 1.1, roofMat, g, 0, y + 0.22, 0);
      cylinder(0.015, 0.024, 0.25, gold, g, 0, base + 1.14, 0, 8);
    }
  } else if (kind === "pyramid") {
    const p = mesh(
      new THREE.ConeGeometry(0.72, 1.03, 4),
      mat(0xc4a668, { metalness: 0.17 }),
      g,
      0,
      base + 0.54,
      0,
    );
    p.rotation.y = Math.PI / 4;
    for (let n = 0; n < 7; n++) {
      const size = 1.01 * (1 - (n + 1) / 9);
      const edges = new THREE.EdgesGeometry(
        new THREE.BoxGeometry(size, 0.01, size),
      );
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: 0x947a45,
          transparent: true,
          opacity: 0.35,
        }),
      );
      line.position.set(0, base + 0.13 + n * 0.12, 0);
      g.add(line);
    }
  } else {
    const marble = mat(0xbcbda5, { map: stoneMap });
    box(0.6, 0.07, 0.54, marble, g, 0, base + 0.04, 0);
    const chest = mesh(
      new THREE.SphereGeometry(0.37, 16, 12),
      marble,
      g,
      0,
      base + 0.27,
      0,
    );
    chest.scale.set(1, 0.75, 0.65);
    cylinder(0.11, 0.18, 0.28, marble, g, 0, base + 0.48, 0);
    const head = mesh(
      new THREE.IcosahedronGeometry(0.26, 2),
      marble,
      g,
      0,
      base + 0.81,
      0,
    );
    head.scale.set(0.8, 1.15, 0.86);
    const hair = mesh(
      new THREE.SphereGeometry(0.27, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mat(0x9fa38a),
      g,
      0,
      base + 0.89,
      -0.025,
    );
    hair.scale.set(0.9, 1, 0.92);
    box(0.055, 0.1, 0.08, marble, g, 0, base + 0.78, 0.23);
  }
}
function updateLight() {
  const f = room().light / 100;
  sun.intensity = 0.8 + f * 2.1;
  ambient.intensity = 0.48 + f * 0.6;
  fill.intensity = 0.4 + f * 0.65;
  renderer.toneMappingExposure = 0.8 + f * 0.65;
}
function updateHighlight() {
  if (selectionRing) {
    architecture.remove(selectionRing);
    selectionRing.geometry.dispose();
    selectionRing.material.dispose();
    selectionRing = null;
  }
  if (!selectedId || preview) return;
  const item = room().items.find((x) => x.id === selectedId);
  if (!item) return;
  const p = exhibitionPosition(item);
  selectionRing = mesh(
    new THREE.RingGeometry(1.1, 1.15, 64),
    new THREE.MeshBasicMaterial({ color: 0xc7a36d, side: THREE.DoubleSide }),
    architecture,
    p.x,
    0.103,
    p.z,
  );
  selectionRing.rotation.x = -Math.PI / 2;
}
function updateCamera() {
  camera = topView ? planCamera : visitorCamera;
  if (topView) {
    planCamera.position.set(0, 35, -3.5);
    planCamera.lookAt(0, 0, -4);
    planCamera.zoom = zoom;
  } else {
    visitorCamera.position.copy(walkPosition);
    visitorCamera.lookAt(
      walkPosition.x + Math.sin(lookYaw) * 10,
      walkPosition.y + Math.sin(lookPitch) * 10,
      walkPosition.z - Math.cos(lookYaw) * 10,
    );
    visitorCamera.fov = THREE.MathUtils.clamp(62 / zoom, 36, 82);
  }
  camera.updateProjectionMatrix();
  if (ceilingGroup) ceilingGroup.visible = !topView;
  $("#zoom-label").textContent = Math.round(zoom * 100) + "%";
  $("#top-view").classList.toggle("active", topView);
  $("#walk-controls").hidden = topView;
  $("#walk-label").textContent = topView ? "布展俯视图" : "沉浸漫游";
}
function resizeScene() {
  const rect = $("#scene").getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  renderer.setSize(rect.width, rect.height);
  const aspect = rect.width / rect.height;
  visitorCamera.aspect = aspect;
  const half = Math.max(20, 13 / aspect);
  planCamera.left = -half * aspect;
  planCamera.right = half * aspect;
  planCamera.top = half;
  planCamera.bottom = -half;
  updateCamera();
}
new ResizeObserver(resizeScene).observe($("#viewport"));
function changeZoom(delta) {
  zoom = Math.max(0.65, Math.min(1.6, zoom + delta));
  updateCamera();
}
$("#zoom-in").onclick = () => changeZoom(0.1);
$("#zoom-out").onclick = () => changeZoom(-0.1);
function resetEntrance() {
  lookYaw = 0;
  lookPitch = 0.085;
  walkPosition.set(0, 3.2, 13);
  zoom = 1;
  topView = false;
  updateCamera();
  $("#enter-hall").hidden = false;
  $("#hall-title").classList.remove("exploring");
  $("#scene-instructions span").textContent =
    "拖动环顾 · WASD / 方向键行走 · 点击展品";
}
$("#reset-camera").onclick = resetEntrance;
$("#top-view").onclick = () => {
  topView = !topView;
  zoom = 1;
  updateCamera();
  $("#enter-hall").hidden = topView;
  $("#scene-instructions span").textContent = topView
    ? "俯视布展 · 开启拖动布置可移动展位"
    : "拖动环顾 · WASD / 方向键行走 · 点击展品";
};
let entranceTransition = null;
$("#enter-hall").onclick = () => {
  topView = false;
  entranceTransition = {
    from: walkPosition.clone(),
    to: new THREE.Vector3(0, 2.3, 4.8),
    start: performance.now(),
  };
  $("#enter-hall").hidden = true;
  $("#hall-title").classList.add("exploring");
  renderer.domElement.focus();
  toast("欢迎步入你的殿堂 · 使用 WASD 或方向键自由探索");
};
const raycaster = new THREE.Raycaster(),
  pointer = new THREE.Vector2(),
  groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
  intersection = new THREE.Vector3();
let drag = null;
function cast(e) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.set(
    ((e.clientX - rect.left) / rect.width) * 2 - 1,
    (-(e.clientY - rect.top) / rect.height) * 2 + 1,
  );
  raycaster.setFromCamera(pointer, camera);
}
function pick(e) {
  cast(e);
  const hits = raycaster.intersectObjects([...itemGroups.values()], true);
  for (const hit of hits) {
    let obj = hit.object;
    while (obj && !obj.userData.itemId) obj = obj.parent;
    if (obj) return obj.userData.itemId;
  }
  return null;
}
renderer.domElement.tabIndex = 0;
renderer.domElement.setAttribute(
  "aria-label",
  "3D 展馆：拖动环顾，使用 WASD 或方向键行走，切换俯视图布展",
);
renderer.domElement.addEventListener("pointerdown", (e) => {
  entranceTransition = null;
  const id = pick(e);
  cast(e);
  const valid = raycaster.ray.intersectPlane(groundPlane, intersection);
  const item = room().items.find((i) => i.id === id),
    p = item ? exhibitionPosition(item) : null;
  drag = {
    x: e.clientX,
    y: e.clientY,
    lastX: e.clientX,
    lastY: e.clientY,
    id,
    moved: false,
    offset:
      p && valid ? { x: p.x - intersection.x, z: p.z - intersection.z } : null,
  };
  renderer.domElement.setPointerCapture(e.pointerId);
  renderer.domElement.focus({ preventScroll: true });
});
renderer.domElement.addEventListener("pointermove", (e) => {
  if (!drag) return;
  if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 4) drag.moved = true;
  if (moveMode && drag.id && drag.offset && !preview) {
    cast(e);
    if (raycaster.ray.intersectPlane(groundPlane, intersection)) {
      const item = room().items.find((i) => i.id === drag.id);
      item.x =
        Math.round(
          Math.max(
            -5.3,
            Math.min(5.3, (intersection.x + drag.offset.x) / 1.6),
          ) * 10,
        ) / 10;
      item.z =
        Math.round(
          Math.max(
            -3.7,
            Math.min(3.7, (intersection.z + drag.offset.z + 6) / 2.5),
          ) * 10,
        ) / 10;
      itemGroups.get(item.id).position.copy(exhibitionPosition(item));
      selectedId = item.id;
      updateHighlight();
      updateSelectionUI();
      markDirty();
    }
  } else if (!topView) {
    lookYaw -= (e.clientX - drag.lastX) * 0.0035;
    lookPitch = THREE.MathUtils.clamp(
      lookPitch + (e.clientY - drag.lastY) * 0.003,
      -0.55,
      0.8,
    );
    updateCamera();
  }
  drag.lastX = e.clientX;
  drag.lastY = e.clientY;
});
renderer.domElement.addEventListener("pointerup", () => {
  if (drag && !drag.moved && drag.id) {
    if (preview) {
      const item = room().items.find((i) => i.id === drag.id);
      if (item.collectionId) showCollection(item.collectionId);
    } else {
      selectedId = drag.id;
      switchDesignTab("display");
      updateSelectionUI();
      updateHighlight();
    }
  } else if (drag && !drag.moved && !preview) {
    selectedId = null;
    updateSelectionUI();
    updateHighlight();
  }
  drag = null;
});
renderer.domElement.addEventListener("pointercancel", () => (drag = null));
renderer.domElement.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    changeZoom(e.deltaY > 0 ? -0.055 : 0.055);
  },
  { passive: false },
);
function moveVisitor(direction, delta = 0.65) {
  if (topView) return;
  entranceTransition = null;
  const forward = new THREE.Vector3(Math.sin(lookYaw), 0, -Math.cos(lookYaw)),
    right = new THREE.Vector3(Math.cos(lookYaw), 0, Math.sin(lookYaw));
  const vector =
    direction === "forward"
      ? forward
      : direction === "back"
        ? forward.negate()
        : direction === "right"
          ? right
          : right.negate();
  const candidate = walkPosition.clone().addScaledVector(vector, delta);
  candidate.x = THREE.MathUtils.clamp(candidate.x, -9.7, 9.7);
  candidate.z = THREE.MathUtils.clamp(candidate.z, -15, 13);
  const blocked =
    room().items.some((i) => {
      const p = exhibitionPosition(i);
      return Math.hypot(candidate.x - p.x, candidate.z - p.z) < 0.95;
    }) ||
    [-18, -10, -2, 6, 13].some((z) =>
      [-6.8, 6.8].some(
        (x) => Math.hypot(candidate.x - x, candidate.z - z) < 0.7,
      ),
    );
  if (!blocked) walkPosition.copy(candidate);
  walkPosition.y = 2.3;
  $("#enter-hall").hidden = true;
  $("#hall-title").classList.add("exploring");
  updateCamera();
}
const movementKeys = new Map([
  ["w", "forward"],
  ["arrowup", "forward"],
  ["s", "back"],
  ["arrowdown", "back"],
  ["a", "left"],
  ["arrowleft", "left"],
  ["d", "right"],
  ["arrowright", "right"],
]);
renderer.domElement.addEventListener("keydown", (e) => {
  if (movementKeys.has(e.key.toLowerCase()) && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    moveVisitor(movementKeys.get(e.key.toLowerCase()));
  }
});
let walkInterval;
$$("[data-walk]").forEach((button) => {
  const stop = () => {
    clearInterval(walkInterval);
    walkInterval = null;
  };
  button.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    moveVisitor(button.dataset.walk, 0.4);
    stop();
    walkInterval = setInterval(() => moveVisitor(button.dataset.walk, 0.2), 90);
  });
  button.addEventListener("pointerup", stop);
  button.addEventListener("pointercancel", stop);
  button.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      moveVisitor(button.dataset.walk);
    }
  });
});
window.addEventListener("blur", () => {
  clearInterval(walkInterval);
  walkInterval = null;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (preview) setPreview(false);
    selectedId = null;
    updateSelectionUI();
    updateHighlight();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === "s") {
    e.preventDefault();
    save();
  }
});
window.addEventListener("beforeunload", (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
});
await dbReady;
updateRoomUI();
buildRoom();
resizeScene();
let lastFrame = 0;
renderer.setAnimationLoop((time) => {
  if (entranceTransition) {
    const a = THREE.MathUtils.clamp(
        (performance.now() - entranceTransition.start) / 1900,
        0,
        1,
      ),
      eased = a * a * (3 - 2 * a);
    walkPosition.lerpVectors(
      entranceTransition.from,
      entranceTransition.to,
      eased,
    );
    updateCamera();
    if (a === 1) entranceTransition = null;
  }
  if (time - lastFrame > 32) {
    renderer.render(scene, camera);
    lastFrame = time;
  }
});
