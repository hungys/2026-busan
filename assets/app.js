// BUSAN COAST 2026｜釜山・冬日海岸誌 — K-Editorial × Blueline Ticket × 인생네컷 互動引擎
(function () {
  "use strict";

  const DATA = window.BUSAN_DATA;
  if (!DATA) return;

  const STORAGE_KEYS = {
    theme: "busan2026_k_theme",
    motion: "busan2026_k_motion",
    cuts: "busan2026_life4cuts",
    cutFrame: "busan2026_cut_frame",
    preCheck: "busan2026_precheck",
    rate: "busan2026_krw_rate",
    capsuleColor: "busan2026_capsule_color"
  };

  const CAPSULE_PALETTES = [
    { name: "珊瑚紅 CORAL", body: "#E05646", stroke: "#5C1E17" },
    { name: "暖陽黃 MUSTARD", body: "#E09A2B", stroke: "#5C3D0C" },
    { name: "海松綠 PINE", body: "#2D6E5E", stroke: "#14382F" },
    { name: "蔚海藍 CERULEAN", body: "#19749E", stroke: "#0D3A52" }
  ];

  const VIEW_TITLES = {
    itinerary: "DAILY SCHEDULE · 每日行程",
    overview: "COAST & 인생네컷 · 海岸與四格",
    weather: "SEA WIND & STYLING · 海風穿搭",
    shopping: "KRW & TAX REFUND · 匯率退稅",
    info: "FLIGHTS & GUIDE · 航班實用"
  };

  const state = {
    view: "itinerary",
    day: detectInitialDay(),
    selectedStopIdx: 1,
    mapZoomId: "all",
    theme: localStorage.getItem(STORAGE_KEYS.theme) || "day",
    motion: localStorage.getItem(STORAGE_KEYS.motion) !== "off",
    capsuleColorIdx: parseInt(localStorage.getItem(STORAGE_KEYS.capsuleColor) || "0", 10) % CAPSULE_PALETTES.length,
    snappedCuts: new Set(loadJson(STORAGE_KEYS.cuts, [])),
    cutFrameTheme: localStorage.getItem(STORAGE_KEYS.cutFrame) || "navy",
    preCheck: new Set(loadJson(STORAGE_KEYS.preCheck, [])),
    krwRate: parseFloat(localStorage.getItem(STORAGE_KEYS.rate) || "0.0235") || 0.0235,
    weatherCache: {},
    phraseCatId: "taxi",
    taxiDestId: (DATA.phraseCategories[0] && DATA.phraseCategories[0].destinations[0] && DATA.phraseCategories[0].destinations[0].id) || "dest-gamcheon"
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function detectInitialDay() {
    const hashMatch = (location.hash || "").match(/day-(\d)/i);
    if (hashMatch) {
      const d = parseInt(hashMatch[1], 10);
      if (d >= 1 && d <= DATA.days.length) return d;
    }
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const found = DATA.days.find((d) => d.isoDate === todayIso);
    return found ? found.day : 1;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function naverUrl(q) {
    return `https://map.naver.com/p/search/${encodeURIComponent(q)}`;
  }

  function googleUrl(q) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }

  // Toast 訊息
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2300);
  }

  // 一鍵複製
  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`✓ 已複製${label ? " " + label : ""}：${text}`);
    } catch (_) {
      showToast(`複製內容：${text}`);
    }
  }

  // 倒數狀態膠囊
  function updateTripStatusBanner() {
    const banner = document.getElementById("tripStatusBanner");
    if (!banner) return;
    const now = new Date();
    const start = new Date("2026-12-28T00:00:00+08:00");
    const end = new Date("2026-12-31T23:59:59+08:00");

    if (now < start) {
      const diffDays = Math.ceil((start - now) / (1000 * 60 * 60 * 24));
      banner.textContent = `D-${diffDays} · 12/28 STARLUX JX900`;
    } else if (now >= start && now <= end) {
      const dayIdx = Math.min(4, Math.max(1, Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1));
      banner.textContent = `LIVE · DAY 0${dayIdx} ${DATA.days[dayIdx - 1].krArea}`;
    } else {
      banner.textContent = "ARCHIVE · 2026 WINTER BUSAN";
    }
  }

  // 晝夜與動態切換
  function applyTheme() {
    const isNight = state.theme === "night";
    document.body.classList.toggle("theme-night", isNight);
    const btn = document.getElementById("themeToggleBtn");
    const icon = document.getElementById("themeToggleIcon");
    const metaTheme = document.getElementById("metaThemeColor");
    if (btn) btn.setAttribute("aria-pressed", String(isNight));
    if (icon) icon.textContent = isNight ? "☀" : "☾";
    if (metaTheme) metaTheme.setAttribute("content", isNight ? "#08131F" : "#EEF4F8");
  }

  function applyMotion() {
    document.body.classList.toggle("motion-paused", !state.motion);
    const btn = document.getElementById("motionToggleBtn");
    if (btn) {
      btn.classList.toggle("is-on", state.motion);
      btn.setAttribute("aria-pressed", String(state.motion));
    }
  }

  // 隨捲動行駛的頂部天空膠囊列車進度軸
  function applyCapsuleColor() {
    const pal = CAPSULE_PALETTES[state.capsuleColorIdx] || CAPSULE_PALETTES[0];
    const car = document.getElementById("scrollCapsuleCar");
    if (car) {
      const bodyRect = car.querySelector(".car-body");
      const roofRect = car.querySelector(".car-roof");
      if (bodyRect) {
        bodyRect.setAttribute("fill", pal.body);
        bodyRect.setAttribute("stroke", pal.stroke);
      }
      if (roofRect) roofRect.setAttribute("stroke", pal.stroke);
    }
  }

  function updateScrollCapsulePosition() {
    const stage = document.getElementById("trackRailStage");
    const car = document.getElementById("scrollCapsuleCar");
    const fill = document.getElementById("trackRailFill");
    if (!stage || !car || !fill) return;

    const docEl = document.documentElement;
    const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    const maxX = Math.max(0, stage.clientWidth - 36);
    car.style.transform = `translateX(${(ratio * maxX).toFixed(1)}px)`;
    fill.style.width = `${(ratio * 100).toFixed(1)}%`;
  }

  // 底部 Dock 與分頁切換
  function switchView(viewName, scrollToMain = false) {
    state.view = viewName;

    document.querySelectorAll(".dock-btn").forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll(".view-panel").forEach((panel) => {
      const active = panel.id === `view-${viewName}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    const dayPills = document.getElementById("topDayPills");
    const viewBadge = document.getElementById("topViewTitle");
    if (dayPills && viewBadge) {
      const isItin = viewName === "itinerary";
      dayPills.hidden = !isItin;
      viewBadge.hidden = isItin;
      if (!isItin) viewBadge.textContent = VIEW_TITLES[viewName] || "BUSAN COAST 2026";
    }

    if (viewName === "overview") renderOverview();
    if (viewName === "weather") renderWeatherView();
    if (viewName === "shopping") renderShoppingView();
    if (viewName === "info") renderInfoView();

    if (scrollToMain) {
      const main = document.getElementById("mainContent");
      const rail = document.getElementById("topStickyRail");
      if (main) {
        const offset = rail ? rail.offsetHeight + 10 : 75;
        const y = main.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
    requestAnimationFrame(updateScrollCapsulePosition);
  }

  function selectDay(dayNum, scrollToChapter = false) {
    state.day = dayNum;
    state.selectedStopIdx = 1;
    state.mapZoomId = "all";
    try {
      history.replaceState(null, "", `#day-${dayNum}`);
    } catch (_) {}

    renderTopDayPills();
    renderHeroChaptersActive();
    renderItineraryDay();

    if (scrollToChapter) {
      const target = document.getElementById("dayChapterHeader");
      const rail = document.getElementById("topStickyRail");
      if (target) {
        const offset = rail ? rail.offsetHeight + 10 : 80;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
    requestAnimationFrame(updateScrollCapsulePosition);
  }

  function renderTopDayPills() {
    const el = document.getElementById("topDayPills");
    if (!el) return;
    el.innerHTML = DATA.days
      .map((d) => {
        const active = d.day === state.day;
        return `
          <button type="button" role="tab" class="top-day-chip ${active ? "is-active" : ""}"
            aria-selected="${active}" data-day="${d.day}">
            <span class="td-num">D${d.day}</span>
            <span>${esc(d.area)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderHeroChaptersActive() {
    document.querySelectorAll("#heroChaptersBar .chapter-jump").forEach((btn) => {
      const d = parseInt(btn.dataset.jumpDay, 10);
      btn.classList.toggle("is-active", d === state.day && state.view === "itinerary");
    });
  }

  // 每日專屬釜山海岸動態天際線 SVG
  function renderDaySceneSvg(sceneType) {
    if (sceneType === "haeundae-skyline") {
      return `
        <svg viewBox="0 0 580 56" class="day-scene-svg" aria-hidden="true">
          <path class="wave-back" fill="var(--wave-back)" d="M -60,41 Q -20,36 20,41 T 100,41 T 180,41 T 260,41 T 340,41 T 420,41 T 500,41 T 580,41 T 660,41 L 660,56 L -60,56 Z"/>
          <path class="wave-front" fill="var(--wave-front)" d="M -60,47 Q -15,42 30,47 T 120,47 T 210,47 T 300,47 T 390,47 T 480,47 T 570,47 T 660,47 L 660,56 L -60,56 Z"/>
          <!-- LCT 摩天大樓群 -->
          <g fill="currentColor" opacity="0.78">
            <rect x="462" y="6" width="13" height="37" rx="1.5"/>
            <rect x="478" y="13" width="11" height="30" rx="1.5"/>
            <rect x="492" y="10" width="11" height="33" rx="1.5"/>
            <rect x="507" y="23" width="9" height="20" rx="1" opacity="0.6"/>
          </g>
          <circle cx="468.5" cy="9" r="2.3" fill="#E05646" class="twinkle-1"/>
          <!-- 海雲台燈光節光拱 -->
          <g fill="none" stroke="#E09A2B" stroke-width="1.6">
            <path d="M 336,41 Q 346,27 356,41" class="twinkle-1"/>
            <path d="M 368,41 Q 378,27 388,41" class="twinkle-2"/>
            <path d="M 400,41 Q 410,27 420,41" class="twinkle-1"/>
          </g>
          <!-- 星宇航機與海岸快線 -->
          <g class="cable-mover-r">
            <path d="M 6,16 L 20,16 L 25,13 L 27,16 L 32,16 L 27,18 L 14,18 L 10,21 L 8,18 Z" fill="currentColor" opacity="0.65"/>
          </g>
        </svg>
      `;
    }

    if (sceneType === "gwangan-bridge") {
      return `
        <svg viewBox="0 0 580 56" class="day-scene-svg" aria-hidden="true">
          <path class="wave-back" fill="var(--wave-back)" d="M -60,42 Q -20,37 20,42 T 100,42 T 180,42 T 260,42 T 340,42 T 420,42 T 500,42 T 580,42 T 660,42 L 660,56 L -60,56 Z"/>
          <path class="wave-front" fill="var(--wave-front)" d="M -60,48 Q -15,43 30,48 T 120,48 T 210,48 T 300,48 T 390,48 T 480,48 T 570,48 T 660,48 L 660,56 L -60,56 Z"/>
          <!-- 廣安大橋雙層跨海吊橋 -->
          <line x1="24" y1="34" x2="556" y2="34" stroke="currentColor" stroke-width="1.9"/>
          <line x1="24" y1="37" x2="556" y2="37" stroke="currentColor" stroke-width="1" opacity="0.55"/>
          <path d="M 185,9 L 185,44 M 395,9 L 395,44" stroke="currentColor" stroke-width="2.8"/>
          <path d="M 60,34 Q 122,24 185,10 Q 290,32 395,10 Q 458,24 520,34" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <g fill="#E09A2B">
            <circle cx="185" cy="9" r="2.2" class="twinkle-1"/>
            <circle cx="395" cy="9" r="2.2" class="twinkle-2"/>
            <circle cx="238" cy="21" r="1.6" class="twinkle-2"/>
            <circle cx="290" cy="25" r="1.8" class="twinkle-1"/>
            <circle cx="342" cy="21" r="1.6" class="twinkle-2"/>
            <rect x="183.5" y="44" width="3" height="8" rx="1" opacity="0.6" class="twinkle-1"/>
            <rect x="393.5" y="44" width="3" height="8" rx="1" opacity="0.6" class="twinkle-2"/>
          </g>
        </svg>
      `;
    }

    if (sceneType === "songdo-cablecar") {
      return `
        <svg viewBox="0 0 580 56" class="day-scene-svg" aria-hidden="true">
          <path class="wave-back" fill="var(--wave-back)" d="M -60,43 Q -20,38 20,43 T 100,43 T 180,43 T 260,43 T 340,43 T 420,43 T 500,43 T 580,43 T 660,43 L 660,56 L -60,56 Z"/>
          <path class="wave-front" fill="var(--wave-front)" d="M -60,49 Q -15,44 30,49 T 120,49 T 210,49 T 300,49 T 390,49 T 480,49 T 570,49 T 660,49 L 660,56 L -60,56 Z"/>
          <line x1="0" y1="19" x2="580" y2="8" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>
          <line x1="0" y1="24" x2="580" y2="13" stroke="currentColor" stroke-width="1" opacity="0.38"/>
          <g class="cable-mover-r">
            <line x1="11" y1="11" x2="11" y2="18" stroke="currentColor" stroke-width="1.3"/>
            <rect x="3" y="18" width="16" height="13" rx="4" fill="#E05646" stroke="#5C1E17" stroke-width="1"/>
            <rect x="5.5" y="20.5" width="11" height="5.5" rx="1.5" fill="#EBF6FA"/>
          </g>
          <g class="cable-mover-l">
            <line x1="11" y1="13" x2="11" y2="20" stroke="currentColor" stroke-width="1.3"/>
            <rect x="3" y="20" width="16" height="13" rx="4" fill="#19749E" stroke="#0D3A52" stroke-width="1"/>
            <rect x="5.5" y="22.5" width="11" height="5.5" rx="1.5" fill="#EBF6FA"/>
          </g>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 580 56" class="day-scene-svg" aria-hidden="true">
        <path class="wave-back" fill="var(--wave-back)" d="M -60,42 Q -20,37 20,42 T 100,42 T 180,42 T 260,42 T 340,42 T 420,42 T 500,42 T 580,42 T 660,42 L 660,56 L -60,56 Z"/>
        <path class="wave-front" fill="var(--wave-front)" d="M -60,48 Q -15,43 30,48 T 120,48 T 210,48 T 300,48 T 390,48 T 480,48 T 570,48 T 660,48 L 660,56 L -60,56 Z"/>
        <!-- 青沙浦紅白雙燈塔 -->
        <path d="M 530,40 L 531.5,21 L 534.5,21 L 536,40 Z" fill="#E05646"/>
        <path d="M 546,40 L 547.5,23 L 550.5,23 L 552,40 Z" fill="#7D97AD"/>
        <!-- 藍線公園高架綠軌 -->
        <g stroke="#296E5D" stroke-width="2.3">
          <line x1="75" y1="31" x2="75" y2="49"/>
          <line x1="195" y1="31" x2="195" y2="49"/>
          <line x1="315" y1="31" x2="315" y2="49"/>
          <line x1="435" y1="31" x2="435" y2="49"/>
        </g>
        <rect x="0" y="29" width="580" height="3" fill="#296E5D"/>
        <g class="sky-capsule-mover mover-primary">
          <rect x="2" y="12" width="35" height="16.5" rx="5.2" fill="#E05646" stroke="#5C1E17" stroke-width="1"/>
          <rect x="6" y="15" width="7" height="5.5" rx="1.2" fill="#EBF6FA"/>
          <rect x="15.5" y="15" width="7" height="5.5" rx="1.2" fill="#EBF6FA"/>
          <rect x="25" y="15" width="7" height="5.5" rx="1.2" fill="#EBF6FA"/>
        </g>
        <g class="sky-capsule-mover mover-secondary">
          <rect x="2" y="12" width="35" height="16.5" rx="5.2" fill="#E09A2B" stroke="#5C3D0C" stroke-width="1"/>
          <rect x="6" y="15" width="7" height="5.5" rx="1.2" fill="#EBF6FA"/>
          <rect x="15.5" y="15" width="7" height="5.5" rx="1.2" fill="#EBF6FA"/>
          <rect x="25" y="15" width="7" height="5.5" rx="1.2" fill="#EBF6FA"/>
        </g>
      </svg>
    `;
  }

  function getDayWeather(dayObj) {
    const cached = state.weatherCache[dayObj.isoDate];
    if (cached) return cached;
    return {
      desc: dayObj.weather.fallbackDesc,
      min: dayObj.weather.fallbackMin,
      max: dayObj.weather.fallbackMax,
      rain: dayObj.weather.fallbackRain
    };
  }

  // ==========================================================================
  // VIEW 1: 每日行程渲染 (Chapter Header + Horizon Explorer + 3 種卡片流)
  // ==========================================================================
  function renderItineraryDay() {
    const dayObj = DATA.days.find((d) => d.day === state.day) || DATA.days[0];
    const w = getDayWeather(dayObj);

    // 1. Chapter Header
    const headEl = document.getElementById("dayChapterHeader");
    if (headEl) {
      headEl.innerHTML = `
        <article class="day-chapter-card">
          <div class="dch-top">
            <div class="dch-num-lockup">
              <span class="dch-big-no">${esc(dayObj.numeral)}</span>
              <span class="dch-kr-area">${esc(dayObj.krArea)} · ${esc(dayObj.area)}</span>
            </div>
            <span class="dch-date-pill">${esc(dayObj.dateFull)} · ${esc(dayObj.weekday)}</span>
          </div>
          <h2 class="dch-title">${esc(dayObj.title)}</h2>
          <p class="dch-summary">${esc(dayObj.summary)}</p>
          <div class="dch-weather-glass">
            <div class="dch-w-row">
              <span class="dch-w-loc">☀ ${esc(dayObj.weather.location)} ｜ ${esc(w.desc)}</span>
              <span class="dch-w-temp">${w.min}° ~ ${w.max}°C &nbsp;·&nbsp; 降雨 ${w.rain}%</span>
            </div>
            <div style="color:var(--text-muted)">${esc(dayObj.weather.windNote)}</div>
            <div style="color:var(--text-body)"><strong>穿搭公式：</strong>${esc(dayObj.weather.outfit)}</div>
          </div>
        </article>
      `;
    }

    // 2. Horizontal Coastline Horizon Explorer
    renderHorizonExplorer(dayObj);

    // 3. Schedule Feed (Ticket / Poster / Venue Cards)
    const feedEl = document.getElementById("dayScheduleFeed");
    if (feedEl) {
      feedEl.innerHTML = dayObj.items.map((item) => renderScheduleCard(item)).join("");
    }

    // 4. Day Pager
    const pagerEl = document.getElementById("dayPagerContainer");
    if (pagerEl) {
      const prev = dayObj.day > 1 ? DATA.days[dayObj.day - 2] : null;
      const next = dayObj.day < DATA.days.length ? DATA.days[dayObj.day] : null;
      pagerEl.innerHTML = `
        <button type="button" class="pager-btn" ${prev ? `data-goto-day="${prev.day}"` : "disabled"}>
          ${prev ? `← DAY 0${prev.day} · ${esc(prev.area)}` : "← START"}
        </button>
        <button type="button" class="pager-btn" ${next ? `data-goto-day="${next.day}"` : "disabled"}>
          ${next ? `DAY 0${next.day} · ${esc(next.area)} →` : "HOMEWARD →"}
        </button>
      `;
    }
  }

  function renderHorizonExplorer(dayObj) {
    const wrap = document.getElementById("dayHorizonExplorer");
    if (!wrap) return;
    const dayMap = (window.BUSAN_DAY_MAPS || {})[String(dayObj.day)];
    if (!dayMap) return;

    const stops = dayMap.stops || [];
    const active = stops.find((s) => s.idx === state.selectedStopIdx) || stops[0];
    const targetItem = dayObj.items.find((it) => it.id === active.targetId) || dayObj.items[0];

    const presets = dayMap.zoomPresets || [{ id: "all", label: "全區", vb: "0 0 600 360" }];
    const activePreset = presets.find((p) => p.id === state.mapZoomId) || presets[0];
    const vbNums = activePreset.vb.split(/\s+/).map(Number);
    const vbW = vbNums[2] || 600;
    const isZoomed = activePreset.id !== "all";
    // Scale strokes & pins smoothly when zoomed into neighborhood viewBox
    const k = Number(Math.max(0.42, Math.min(1, vbW / 600)).toFixed(3));

    const routePts = stops.map((s) => `${s.gx},${s.gy}`).join(" ");

    const labelsSvg = (dayMap.labels || [])
      .map((lb) => {
        const cls = lb.kind === "sea" ? "vmap-lbl-sea" : lb.kind === "sub" ? "vmap-lbl-sub" : "vmap-lbl-road";
        return `<text x="${lb.x}" y="${lb.y}" text-anchor="middle" class="vmap-lbl ${cls}" font-size="${(10.8 * k).toFixed(2)}" stroke-width="${(3.0 * k).toFixed(2)}">${esc(lb.text)}</text>`;
      })
      .join("");

    // Paint non-selected pins first, then selected pin on top
    const orderedStops = [...stops.filter((s) => s.idx !== active.idx), ...stops.filter((s) => s.idx === active.idx)];

    const pinsSvg = orderedStops
      .map((s) => {
        const sel = s.idx === active.idx;
        const px = isZoomed ? s.gx : s.x;
        const py = isZoomed ? s.gy : s.y;
        const leader =
          !isZoomed && Math.hypot(px - s.gx, py - s.gy) > 2.2
            ? `<line x1="${s.gx}" y1="${s.gy}" x2="${px}" y2="${py}" class="vmap-leader" stroke-width="${(1.3 * k).toFixed(2)}" />`
            : "";

        if (s.isOriginBadge && !isZoomed) {
          const bw = 96;
          const bh = 22;
          const bx = Math.min(592 - bw, Math.max(8, px - bw * 0.65));
          const by = Math.max(6, py - bh / 2);
          return `
            <g class="vmap-pin ${sel ? "is-selected" : ""}" data-h-stop="${s.idx}" role="button" tabindex="0" aria-label="站點 ${s.idx} ${esc(s.label)}">
              ${sel ? `<rect x="${bx - 3}" y="${by - 3}" width="${bw + 6}" height="${bh + 6}" rx="14" class="vmap-pin-pulse" />` : ""}
              <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="11" class="vmap-pin-body" stroke-width="2" />
              <text x="${bx + bw / 2}" y="${by + 14.8}" text-anchor="middle" class="vmap-pin-num" font-size="10.2">① 海雲台出發 ↗</text>
            </g>
          `;
        }

        const r = (sel ? 12.2 : 10.4) * k;
        return `
          ${leader}
          <g class="vmap-pin ${sel ? "is-selected" : ""}" transform="translate(${px},${py})" data-h-stop="${s.idx}" role="button" tabindex="0" aria-label="站點 ${s.idx} ${esc(s.label)}">
            <circle r="${(18 * k).toFixed(1)}" fill="transparent" />
            ${sel ? `<circle r="${(17.5 * k).toFixed(1)}" class="vmap-pin-pulse" />` : ""}
            <circle r="${r.toFixed(2)}" class="vmap-pin-body" stroke-width="${(2.4 * k).toFixed(2)}" />
            <text y="${(3.7 * k).toFixed(2)}" text-anchor="middle" class="vmap-pin-num" font-size="${(10.4 * k).toFixed(2)}">${s.idx}</text>
          </g>
        `;
      })
      .join("");

    const naverBtn =
      targetItem && targetItem.naverQuery
        ? `<a href="${naverUrl(targetItem.naverQuery)}" target="_blank" rel="noopener" class="rmap-naver-btn">Naver ↗</a>`
        : "";

    const hasBridge = Boolean(dayMap.bridge);
    const hasSubway = Boolean(dayMap.subway);
    const hasRail = Boolean(dayMap.specialRail);

    wrap.innerHTML = `
      <section class="route-map-card" aria-label="今日路線與真實方位圖">
        <div class="rmap-header">
          <span class="meta-tag">TODAY'S ROUTE MAP · 今日路線與方位</span>
          <div class="rmap-zoom-pills" role="group" aria-label="地圖視野切換">
            ${presets
              .map(
                (zp) => `
              <button type="button" class="rmap-zoom-btn ${zp.id === activePreset.id ? "is-active" : ""}" data-map-zoom="${esc(zp.id)}">
                ${esc(zp.label)}
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="rmap-stage">
          <svg viewBox="${esc(activePreset.vb)}" class="rmap-svg" role="img" aria-label="DAY 0${dayObj.day} ${esc(dayObj.area)} 互動路線地圖">
            <rect x="-40" y="-40" width="680" height="440" class="vmap-sea" />
            <path d="${dayMap.land}" class="vmap-land" stroke-width="${(1.2 * k).toFixed(2)}" />
            ${dayMap.park ? `<path d="${dayMap.park}" class="vmap-park" />` : ""}
            ${dayMap.beach ? `<path d="${dayMap.beach}" class="vmap-beach" stroke-width="${(0.8 * k).toFixed(2)}" />` : ""}
            ${dayMap.minor ? `<path d="${dayMap.minor}" class="vmap-minor" stroke-width="${(1.1 * k).toFixed(2)}" />` : ""}
            ${dayMap.major ? `<path d="${dayMap.major}" class="vmap-major" stroke-width="${(2.0 * k).toFixed(2)}" />` : ""}
            ${hasBridge ? `<path d="${dayMap.bridge}" class="vmap-bridge" stroke-width="${(2.8 * k).toFixed(2)}" />` : ""}
            ${hasSubway ? `<path d="${dayMap.subway}" class="vmap-subway" stroke-width="${(1.7 * k).toFixed(2)}" stroke-dasharray="${(5 * k).toFixed(1)} ${(3 * k).toFixed(1)}" />` : ""}
            ${hasRail ? `<path d="${dayMap.specialRail}" class="vmap-rail" stroke-width="${(2.0 * k).toFixed(2)}" stroke-dasharray="${(3.2 * k).toFixed(1)} ${(2.8 * k).toFixed(1)}" />` : ""}
            <polyline points="${routePts}" class="vmap-route" stroke-width="${(2.3 * k).toFixed(2)}" stroke-dasharray="${(6 * k).toFixed(1)} ${(4 * k).toFixed(1)}" />
            ${labelsSvg}
            ${pinsSvg}
          </svg>
          <span class="rmap-badge">REAL GPS · 離線向量地圖</span>
        </div>

        <div class="rmap-legend" aria-hidden="true">
          <span class="rmap-leg-item"><i class="leg-line"></i>今日動線</span>
          ${hasSubway ? `<span class="rmap-leg-item"><i class="leg-line leg-subway"></i>地鐵線</span>` : ""}
          ${hasBridge ? `<span class="rmap-leg-item"><i class="leg-line leg-bridge"></i>跨海大橋</span>` : ""}
          ${hasRail ? `<span class="rmap-leg-item"><i class="leg-line leg-rail"></i>${dayObj.day === 3 ? "海上纜車" : "藍線膠囊軌道"}</span>` : ""}
        </div>

        <div class="rmap-stops-grid" role="tablist" aria-label="當日站點編號清單">
          ${stops
            .map((s) => {
              const sel = s.idx === active.idx;
              return `
                <button type="button" role="tab" aria-selected="${sel}" class="rmap-chip ${sel ? "is-selected" : ""}" data-h-stop="${s.idx}">
                  <span class="rmap-chip-no">${s.idx}</span>
                  <span class="rmap-chip-lbl">${esc(s.short || s.label)}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="rmap-jump-bar">
          <div class="rmap-jump-info">
            <span class="rmap-jump-title">#${active.idx} ${esc(targetItem ? targetItem.title : active.label)}</span>
            <span class="rmap-jump-meta">· ${esc(targetItem ? targetItem.time : active.time)}${targetItem && targetItem.transit ? ` · ${esc(targetItem.transit.tag)}` : ""}</span>
          </div>
          <div class="rmap-jump-actions">
            ${naverBtn}
            <button type="button" class="rmap-jump-btn" data-scroll-item="${esc(active.targetId)}">跳至卡片 ↓</button>
          </div>
        </div>
      </section>
    `;
  }

  function buildCardActionsHtml(item) {
    const actions = [];
    if (item.links && item.links.length) {
      item.links.forEach((l) => {
        actions.push(
          `<a href="${esc(l.url)}" target="_blank" rel="noopener" class="action-pill ${l.primary ? "is-primary" : ""}">${esc(l.label)}</a>`
        );
      });
    }
    if (item.naverQuery) {
      actions.push(
        `<a href="${naverUrl(item.naverQuery)}" target="_blank" rel="noopener" class="action-pill btn-map-naver">Naver Map ↗</a>`
      );
    }
    if (item.googleQuery) {
      actions.push(
        `<a href="${googleUrl(item.googleQuery)}" target="_blank" rel="noopener" class="action-pill btn-map-google">Google Maps</a>`
      );
    }
    if (item.taxiDestId) {
      const destObj = DATA.phraseCategories[0].destinations.find((d) => d.id === item.taxiDestId);
      const shortName = destObj ? destObj.short : "目的地";
      actions.push(
        `<button type="button" class="action-pill btn-taxi-card" data-open-taxi="${esc(item.taxiDestId)}">🚕 司機手牌：${esc(shortName)}</button>`
      );
    }
    if (item.phraseTab) {
      actions.push(
        `<button type="button" class="action-pill" data-open-phrase="${esc(item.phraseTab)}">💬 點餐／退稅韓文</button>`
      );
    }
    if (item.cutId) {
      const snapped = state.snappedCuts.has(item.cutId);
      actions.push(
        `<button type="button" class="action-pill btn-snap-cut ${snapped ? "is-snapped" : ""}" data-snap-cut="${esc(item.cutId)}">
          ${snapped ? "✓ 已拍人生四格 (인생네컷)" : "📸 拍下人生四格 (인생네컷)"}
        </button>`
      );
    }
    return actions.length ? `<div class="item-actions">${actions.join("")}</div>` : "";
  }

  function buildCodesAndTipHtml(item) {
    const codesHtml =
      item.codes && item.codes.length
        ? `<div class="code-chips-wrap">
             ${item.codes
               .map(
                 (c) => `
                 <button type="button" class="code-copy-chip" data-copy-val="${esc(c.value)}" data-copy-lbl="${esc(c.label)}">
                   <span class="code-chip-label">${esc(c.label)}</span>
                   <span class="code-chip-val">${esc(c.value)}</span>
                   <span class="code-chip-action">複製</span>
                 </button>`
               )
               .join("")}
           </div>`
        : "";

    const tipHtml = item.tip
      ? `<div class="local-tip-box"><span class="local-tip-tag">LOCAL TIP</span>${esc(item.tip)}</div>`
      : "";

    return codesHtml + tipHtml;
  }

  function buildTransitBarHtml(item) {
    if (!item.transit || !item.transit.route) return "";
    const mode = item.transit.mode || "walk";
    return `
      <div class="transit-plan-bar mode-${esc(mode)}">
        <span class="tp-badge">${esc(item.transit.tag || "預計交通")}</span>
        <span class="tp-route">${esc(item.transit.route)}</span>
      </div>
    `;
  }

  function renderScheduleCard(item) {
    const style = item.cardStyle || "venue";
    const transitHtml = buildTransitBarHtml(item);
    const extrasHtml = buildCodesAndTipHtml(item);
    const actionsHtml = buildCardActionsHtml(item);

    // Format A: 撕票齒孔車票／登機證卡 (或 D4 海報+車票混合旗艦卡)
    if (style === "ticket" || style === "poster-ticket") {
      const tm = item.ticketMeta || {};
      const topPosterHtml =
        style === "poster-ticket" && item.art
          ? `<div class="poster-visual-wrap" data-lightbox-src="${esc(item.art.src)}" data-lightbox-cap="${esc(item.art.caption)}">
               <img src="${esc(item.art.src)}" alt="${esc(item.art.caption)}" />
               <div class="poster-floating-top">
                 <span class="poster-feature-tag">${esc(item.posterTag || "SIGNATURE")}</span>
                 <span class="poster-time-pill">${esc(item.time)}</span>
               </div>
             </div>`
          : "";

      const routeIcon = item.cat === "flight" ? "✈" : item.id.includes("capsule") ? "🚃" : "✦";

      return `
        <article class="feed-card ticket-card" id="${esc(item.id)}" data-cat="${esc(item.cat)}">
          ${topPosterHtml}
          <div class="ticket-top-band">
            <span class="ticket-type-label">${esc(tm.type || item.catLabel)}</span>
            <span class="ticket-time-chip">${esc(item.time)} · ${esc(item.period)}</span>
          </div>
          <div class="ticket-route-grid">
            <div>
              <span class="tk-station-code">${esc(tm.fromCode)}</span>
              <span class="tk-station-name">${esc(tm.fromName)}</span>
            </div>
            <div class="tk-arrow-mid">── ${routeIcon} ──</div>
            <div>
              <span class="tk-station-code">${esc(tm.toCode)}</span>
              <span class="tk-station-name">${esc(tm.toName)}</span>
            </div>
            <div class="tk-code-box">
              <span class="tk-code-lbl">PASS / CODE</span>
              <span class="tk-code-val">${esc(tm.flightNo)}</span>
            </div>
          </div>
          <div class="ticket-perforation" aria-hidden="true">
            <div class="ticket-perf-line"></div>
          </div>
          <div class="ticket-stub-body">
            <h3 class="card-main-title">${esc(item.title)}</h3>
            ${item.subtitle ? `<p class="card-kr-sub">${esc(item.subtitle)}</p>` : ""}
            ${transitHtml}
            <p class="card-desc">${esc(item.desc)}</p>
            ${extrasHtml}
            ${actionsHtml}
            <div class="ticket-barcode-row" aria-hidden="true">
              <div class="barcode-bars"></div>
              <span class="barcode-serial">${esc(tm.serial || "BUSAN-2026")}</span>
            </div>
          </div>
        </article>
      `;
    }

    // Format B: 滿版雜誌海報大卡
    if (style === "poster" && item.art) {
      return `
        <article class="feed-card poster-card" id="${esc(item.id)}" data-cat="${esc(item.cat)}">
          <div class="poster-visual-wrap" data-lightbox-src="${esc(item.art.src)}" data-lightbox-cap="${esc(item.art.caption)}">
            <img src="${esc(item.art.src)}" alt="${esc(item.art.caption)}" loading="lazy" />
            <div class="poster-floating-top">
              <span class="poster-feature-tag">${esc(item.posterTag || item.catLabel)}</span>
              <span class="poster-time-pill">${esc(item.time)}</span>
            </div>
          </div>
          <div class="poster-body">
            <div class="card-header-line">
              <span class="cat-kicker">${esc(item.catLabel)}</span>
              ${item.badge ? `<span class="status-pill tone-${esc(item.badgeTone || "ocean")}">${esc(item.badge)}</span>` : ""}
            </div>
            <h3 class="card-main-title">${esc(item.title)}</h3>
            ${item.subtitle ? `<p class="card-kr-sub">${esc(item.subtitle)}</p>` : ""}
            ${transitHtml}
            <p class="card-desc">${esc(item.desc)}</p>
            ${extrasHtml}
            ${actionsHtml}
          </div>
        </article>
      `;
    }

    // Format C: 清透海玻璃店家／景點卡
    return `
      <article class="feed-card venue-card" id="${esc(item.id)}" data-cat="${esc(item.cat)}" data-phase="${esc(item.phase || "midday")}">
        <div class="card-header-line">
          <div class="time-phase-group">
            <span class="time-mono-pill">${esc(item.time)}</span>
            <span class="cat-kicker">${esc(item.catLabel)}</span>
          </div>
          ${item.badge ? `<span class="status-pill tone-${esc(item.badgeTone || "ocean")}">${esc(item.badge)}</span>` : ""}
        </div>
        <h3 class="card-main-title">${esc(item.title)}</h3>
        ${item.subtitle ? `<p class="card-kr-sub">${esc(item.subtitle)}</p>` : ""}
        ${transitHtml}
        <p class="card-desc">${esc(item.desc)}</p>
        ${extrasHtml}
        ${actionsHtml}
      </article>
    `;
  }

  // ==========================================================================
  // VIEW 2: 海岸全圖 ＆ 韓國「人生四格 (인생네컷)」拍貼收集冊
  // ==========================================================================
  function updateDockCutBadge() {
    const total = DATA.life4cuts.length;
    const count = state.snappedCuts.size;
    const dockBadge = document.getElementById("dockCutBadge");
    const pill = document.getElementById("cutProgressPill");
    if (dockBadge) dockBadge.textContent = `${count}/${total}`;
    if (pill) pill.textContent = `${count} / ${total} FRAMES`;
  }

  function renderOverview() {
    // 1. 釜山全圖互動地標釘
    const pinsEl = document.getElementById("overviewMapPins");
    if (pinsEl) {
      pinsEl.innerHTML = DATA.overviewPins
        .map(
          (p) => `
          <button type="button" class="overview-pin" style="left:${p.x}%;top:${p.y}%" data-jump-day="${p.day}">
            <span class="overview-pin-dot"></span>
            <span class="overview-pin-text">
              <span class="overview-pin-code">${esc(p.code)}</span>
              <span class="overview-pin-label">${esc(p.label)}</span>
            </span>
          </button>`
        )
        .join("");
    }

    // 2. 人生四格相紙渲染 (兩條各 4 格)
    renderLife4CutsStudio();

    // 3. 四日快速章節列
    const cardsEl = document.getElementById("overviewDayCards");
    if (cardsEl) {
      cardsEl.innerHTML = DATA.days
        .map(
          (d) => `
          <button type="button" class="ov-day-card" data-jump-day="${d.day}">
            <span class="ov-day-num">${esc(d.numeral)}</span>
            <div class="ov-day-body">
              <div class="ov-day-meta">${esc(d.dateFull)} · ${esc(d.krArea)}</div>
              <div class="ov-day-title">${esc(d.title)}</div>
              <div class="ov-day-chips">${esc(d.highlights.join(" · "))}</div>
            </div>
            <span aria-hidden="true" style="color:var(--ocean-cerulean);font-weight:800">→</span>
          </button>`
        )
        .join("");
    }
  }

  function renderLife4CutsStudio() {
    updateDockCutBadge();
    document.querySelectorAll("#cutFrameThemeBar .frame-swatch").forEach((sw) => {
      sw.classList.toggle("is-active", sw.dataset.frameTheme === state.cutFrameTheme);
    });

    const wrap = document.getElementById("life4cutsStripsWrap");
    if (!wrap) return;

    const stripA = DATA.life4cuts.slice(0, 4);
    const stripB = DATA.life4cuts.slice(4, 8);

    const renderStrip = (cuts, seriesTag) => `
      <div class="photo-strip frame-${esc(state.cutFrameTheme)}">
        ${cuts
          .map((c) => {
            const snapped = state.snappedCuts.has(c.id);
            const bgStyle = c.img
              ? `background-image:url('${esc(c.img)}')`
              : `background:${c.gradient}`;
            return `
              <button type="button" class="cut-slot" data-snap-cut="${esc(c.id)}" aria-pressed="${snapped}">
                ${
                  snapped
                    ? `<div class="cut-exposed" style="${bgStyle}">
                         <div class="cut-exposed-caption">
                           <div>
                             <span class="cut-cap-kr">${esc(c.kr)}</span>
                             <span class="cut-cap-zh">${esc(c.title)}</span>
                           </div>
                           <span class="cut-cap-date">${esc(c.dateTag)}</span>
                         </div>
                       </div>`
                    : `<div class="cut-unexposed">
                         <span class="cut-unexposed-no">FRAME ${esc(c.frameNo)} · DAY 0${c.day}</span>
                         <span class="cut-unexposed-title">${esc(c.title)}</span>
                         <span class="cut-unexposed-cta">📸 點擊快門顯影 (${esc(c.kr)})</span>
                       </div>`
                }
              </button>
            `;
          })
          .join("")}
        <div class="strip-footer">
          <span class="strip-brand-kr">인생네컷 · BUSAN</span>
          <span class="strip-brand-meta">${seriesTag} · 2026.12</span>
        </div>
      </div>
    `;

    wrap.innerHTML =
      renderStrip(stripA, "STRIP 01 · EAST COAST") +
      renderStrip(stripB, "STRIP 02 · WEST & BLUELINE");
  }

  function toggleLife4Cut(cutId) {
    const obj = DATA.life4cuts.find((c) => c.id === cutId);
    const name = obj ? obj.title : "景點";
    if (state.snappedCuts.has(cutId)) {
      state.snappedCuts.delete(cutId);
      showToast(`已重設「${name}」人生四格底片`);
    } else {
      state.snappedCuts.add(cutId);
      showToast(`📸 咔嚓！「${name}」已顯影收入釜山人生四格！`);
    }
    saveJson(STORAGE_KEYS.cuts, Array.from(state.snappedCuts));
    updateDockCutBadge();
    if (state.view === "itinerary") renderItineraryDay();
    if (state.view === "overview") renderLife4CutsStudio();
  }

  // ==========================================================================
  // VIEW 3: 海風天氣與穿搭
  // ==========================================================================
  function decodeWmoCode(code) {
    if (code === 0) return "晴朗無雲";
    if (code === 1 || code === 2) return "晴時多雲";
    if (code === 3) return "多雲";
    if (code >= 45 && code <= 48) return "海岸薄霧";
    if (code >= 51 && code <= 67) return "局部微雨";
    if (code >= 71 && code <= 77) return "零星飄雪";
    return "晴朗乾燥";
  }

  async function syncBusanWeather() {
    const statusEl = document.getElementById("weatherSyncStatus");
    if (statusEl) statusEl.textContent = "正在連線 Open-Meteo 同步釜山海岸氣象…";

    try {
      const res = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=35.1587&longitude=129.1604&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max&current_weather=true&timezone=Asia%2FSeoul"
      );
      if (!res.ok) throw new Error("http");
      const json = await res.json();

      let matched = 0;
      if (json.daily && Array.isArray(json.daily.time)) {
        json.daily.time.forEach((iso, i) => {
          state.weatherCache[iso] = {
            desc: decodeWmoCode(json.daily.weathercode[i]),
            min: Math.round(json.daily.temperature_2m_min[i]),
            max: Math.round(json.daily.temperature_2m_max[i]),
            rain: json.daily.precipitation_probability_max?.[i] ?? 10
          };
          if (DATA.days.some((d) => d.isoDate === iso)) matched++;
        });
      }
      const cur = json.current_weather ? `${Math.round(json.current_weather.temperature)}°C` : "";
      if (statusEl) {
        statusEl.textContent =
          matched > 0
            ? `✓ 已同步釜山 12/28–12/31 海岸即時預報（目前海雲台實測 ${cur}）`
            : `✓ 已連線釜山氣象站（目前海雲台實測 ${cur}；行程日顯示 12 月底氣候基準）`;
      }
      if (state.view === "itinerary") renderItineraryDay();
      if (state.view === "weather") renderWeatherView();
    } catch (_) {
      if (statusEl) {
        statusEl.textContent = "離線模式 · 顯示釜山 12 月底冬季海岸氣候基準（1°C～9°C）";
      }
      if (state.view === "weather") renderWeatherView();
    }
  }

  function renderWeatherView() {
    const grid = document.getElementById("weatherCardsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.days
      .map((d) => {
        const w = getDayWeather(d);
        return `
          <button type="button" class="wf-day-card" data-jump-day="${d.day}">
            <div class="wf-top">
              <span>DAY 0${d.day} · ${esc(d.dateFull)}</span>
              <span>降雨 ${w.rain}%</span>
            </div>
            <div class="wf-loc">${esc(d.weather.location)}</div>
            <div class="wf-temp-row">
              <span class="wf-temp-big">${w.min}° ~ ${w.max}°C</span>
              <span class="wf-cond">${esc(w.desc)}</span>
            </div>
            <p class="wf-note">${esc(d.weather.windNote)}</p>
          </button>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // VIEW 4: 韓元匯率與韓國退稅試算
  // ==========================================================================
  function computeKoreaTaxRefund(krw) {
    if (krw < 15000) return 0;
    if (krw < 30000) return 1000;
    if (krw < 50000) return 2000;
    if (krw < 75000) return 3500;
    if (krw < 100000) return 5000;
    if (krw < 125000) return 6000;
    if (krw < 150000) return 7500;
    if (krw < 200000) return 10000;
    if (krw < 250000) return 13000;
    if (krw < 300000) return 16500;
    if (krw < 400000) return 22000;
    return Math.round((krw * 0.065) / 500) * 500;
  }

  async function syncKrwExchangeRate() {
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/KRW");
      if (!res.ok) return;
      const json = await res.json();
      if (json?.rates?.TWD) {
        state.krwRate = Number(json.rates.TWD.toFixed(5));
        localStorage.setItem(STORAGE_KEYS.rate, String(state.krwRate));
        const rateEl = document.getElementById("calcRateInput");
        if (rateEl) rateEl.value = state.krwRate;
        const badge = document.getElementById("rateStatusBadge");
        if (badge) badge.textContent = `即時匯率 1 KRW = ${state.krwRate} TWD`;
        updateCalculatorOutput();
      }
    } catch (_) {}
  }

  function updateCalculatorOutput() {
    const krwEl = document.getElementById("calcKrwInput");
    const rateEl = document.getElementById("calcRateInput");
    if (!krwEl || !rateEl) return;

    const krw = Math.max(0, parseFloat(krwEl.value) || 0);
    const rate = Math.max(0.0001, parseFloat(rateEl.value) || state.krwRate);
    state.krwRate = rate;

    const refundKrw = computeKoreaTaxRefund(krw);
    const netKrw = Math.max(0, krw - refundKrw);

    const rawTwd = Math.round(krw * rate);
    const refundTwd = Math.round(refundKrw * rate);
    const netTwd = Math.max(0, rawTwd - refundTwd);

    document.getElementById("resRawTwd").textContent = `NT$ ${rawTwd.toLocaleString()}`;
    document.getElementById("resRawKrw").textContent = `₩${Math.round(krw).toLocaleString()}`;
    document.getElementById("resRefundTwd").textContent = `- NT$ ${refundTwd.toLocaleString()}`;
    document.getElementById("resRefundKrw").textContent = `約退 ₩${refundKrw.toLocaleString()}`;
    document.getElementById("resNetTwd").textContent = `NT$ ${netTwd.toLocaleString()}`;
    document.getElementById("resNetKrw").textContent = `實付 ₩${Math.round(netKrw).toLocaleString()}`;

    const hintEl = document.getElementById("taxFreeThresholdHint");
    if (hintEl) {
      if (krw >= 15000) {
        hintEl.textContent = "✓ 已達韓國 ₩15,000 免稅門檻（樂天超市單筆未滿 ₩1,000,000 可護照即時退稅）";
        hintEl.style.color = "var(--capsule-pine)";
      } else {
        const diff = 15000 - Math.round(krw);
        hintEl.textContent = `還差 ₩${diff.toLocaleString()}（約 NT$ ${Math.round(diff * rate)}）即可達韓國 ₩15,000 退稅門檻`;
        hintEl.style.color = "var(--capsule-amber)";
      }
    }
  }

  function renderShoppingView() {
    const rateInput = document.getElementById("calcRateInput");
    if (rateInput) rateInput.value = state.krwRate;
    updateCalculatorOutput();
  }

  // ==========================================================================
  // VIEW 5: 航班住宿與行前實用
  // ==========================================================================
  function renderInfoView() {
    const vaultEl = document.getElementById("voucherVaultList");
    if (vaultEl) {
      vaultEl.innerHTML = (DATA.travelSummary || [])
        .map((v) => {
          const codes = (v.codes || [])
            .map(
              (c) => `
              <button type="button" class="code-copy-chip" data-copy-val="${esc(c.value)}" data-copy-lbl="${esc(c.label)}">
                <span class="code-chip-label">${esc(c.label)}</span>
                <span class="code-chip-val">${esc(c.value)}</span>
                <span class="code-chip-action">複製</span>
              </button>`
            )
            .join("");
          const actions = [];
          (v.links || []).forEach((l) => {
            actions.push(
              `<a href="${esc(l.url)}" target="_blank" rel="noopener" class="action-pill ${l.primary ? "is-primary" : ""}">${esc(l.label)}</a>`
            );
          });
          if (v.naverQuery) {
            actions.push(
              `<a href="${naverUrl(v.naverQuery)}" target="_blank" rel="noopener" class="action-pill btn-map-naver">Naver Map ↗</a>`
            );
          }
          if (v.googleQuery) {
            actions.push(
              `<a href="${googleUrl(v.googleQuery)}" target="_blank" rel="noopener" class="action-pill btn-map-google">Google Maps</a>`
            );
          }
          if (v.taxiDestId) {
            actions.push(
              `<button type="button" class="action-pill btn-taxi-card" data-open-taxi="${esc(v.taxiDestId)}">🚕 司機手牌</button>`
            );
          }
          return `
            <div class="summary-item-card">
              <div class="card-meta-row">
                <span class="meta-tag">${esc(v.category)}</span>
                <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted)">${esc(v.day)}</span>
              </div>
              <h4 style="margin:2px 0 5px;font-size:15.5px">${esc(v.title)}</h4>
              ${v.detail ? `<p style="margin:0 0 8px;font-size:12.8px;color:var(--text-body)">${esc(v.detail)}</p>` : ""}
              ${codes ? `<div class="code-chips-wrap">${codes}</div>` : ""}
              ${actions.length ? `<div class="pill-links-row">${actions.join("")}</div>` : ""}
            </div>
          `;
        })
        .join("");
    }
    renderPreTripChecklist();
  }

  function renderPreTripChecklist() {
    const wrap = document.getElementById("preTripChecklistContainer");
    const counter = document.getElementById("preCheckCounter");
    const bar = document.getElementById("preCheckProgressBar");
    const total = DATA.preTripChecklist.length;
    const done = DATA.preTripChecklist.filter((c) => state.preCheck.has(c.id)).length;

    if (counter) counter.textContent = `${done} / ${total}`;
    if (bar) bar.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    if (!wrap) return;

    wrap.innerHTML = DATA.preTripChecklist
      .map((item) => {
        const checked = state.preCheck.has(item.id);
        return `
          <label class="check-row ${checked ? "is-checked" : ""}">
            <input type="checkbox" data-precheck="${esc(item.id)}" ${checked ? "checked" : ""} />
            <span style="font-size:13.2px;color:var(--text-ink)">${esc(item.text)}</span>
          </label>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // 橫向翻牌式「韓文司機大字手牌 & 餐廳退稅手牌」Modal
  // ==========================================================================
  function openPhraseModal(catId = "taxi", destId = null) {
    state.phraseCatId = catId || "taxi";
    if (destId) state.taxiDestId = destId;
    const modal = document.getElementById("phraseModal");
    if (!modal) return;
    renderPhraseModal();
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");

    if (state.phraseCatId === "taxi") {
      requestAnimationFrame(() => scrollTaxiCarouselTo(state.taxiDestId, false));
    }
  }

  function closePhraseModal() {
    const modal = document.getElementById("phraseModal");
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
  }

  function scrollTaxiCarouselTo(destId, smooth = true) {
    const carousel = document.getElementById("taxiCarousel");
    const card = carousel ? carousel.querySelector(`[data-taxi-slide="${destId}"]`) : null;
    if (carousel && card) {
      carousel.scrollTo({
        left: card.offsetLeft - carousel.offsetLeft,
        behavior: smooth ? "smooth" : "auto"
      });
    }
    document.querySelectorAll("#destQuickStrip .dest-chip").forEach((ch) => {
      ch.classList.toggle("is-active", ch.dataset.selectDest === destId);
    });
  }

  function renderPhraseModal() {
    const tabsEl = document.getElementById("phraseCategoryTabs");
    const bodyEl = document.getElementById("phraseModalBody");
    if (!tabsEl || !bodyEl) return;

    tabsEl.innerHTML = DATA.phraseCategories
      .map(
        (c) => `
        <button type="button" class="modal-cat-tab ${c.id === state.phraseCatId ? "is-active" : ""}"
          data-phrase-cat="${esc(c.id)}">${esc(c.label)}</button>`
      )
      .join("");

    const cat = DATA.phraseCategories.find((c) => c.id === state.phraseCatId) || DATA.phraseCategories[0];

    if (cat.id === "taxi") {
      const total = cat.destinations.length;
      bodyEl.innerHTML = `
        <p style="margin:0 0 8px;font-size:12px;color:var(--text-muted)">← 左右滑動手牌翻頁，或點擊下方地標快速切換 →</p>
        <div class="dest-quick-strip" id="destQuickStrip">
          ${cat.destinations
            .map(
              (d) => `
              <button type="button" class="dest-chip ${d.id === state.taxiDestId ? "is-active" : ""}"
                data-select-dest="${esc(d.id)}">${esc(d.short)}</button>`
            )
            .join("")}
        </div>
        <div class="taxi-flashcard-carousel" id="taxiCarousel">
          ${cat.destinations
            .map(
              (dest, idx) => `
              <div class="taxi-flashcard" data-taxi-slide="${esc(dest.id)}">
                <div>
                  <div class="tf-top-row">
                    <span class="tf-step">${esc(dest.stepTag)}</span>
                    <span class="tf-count">CARD ${idx + 1} / ${total}</span>
                  </div>
                  <p class="tf-driver-greet">기사님, 여기로 가주세요.</p>
                  <div class="tf-placard">
                    <p class="tf-kr-big">${esc(dest.krTitle)}</p>
                    <span class="tf-kr-sub">${esc(dest.krSub)}</span>
                  </div>
                  <p class="tf-addr">${esc(dest.address)}</p>
                  <p class="tf-hint">${esc(dest.zhHint)}</p>
                </div>
                <div class="tf-actions">
                  <button type="button" class="action-pill is-primary" data-copy-val="${esc(dest.address)}" data-copy-lbl="韓文地址">
                    📋 複製韓文地址
                  </button>
                  <a href="${naverUrl(dest.krTitle)}" target="_blank" rel="noopener" class="action-pill btn-map-naver">
                    Naver Map ↗
                  </a>
                </div>
              </div>`
            )
            .join("")}
        </div>
        <div style="margin-top:12px;display:grid;gap:7px">
          ${cat.politeExtras
            .map(
              (p) => `
              <div class="phrase-item-card" style="padding:10px 13px">
                <p class="phrase-kr" style="font-size:15.5px">${esc(p.kr)}</p>
                <p class="phrase-pron">${esc(p.pron)}</p>
                <p class="phrase-zh">${esc(p.zh)}</p>
              </div>`
            )
            .join("")}
        </div>
      `;

      const carousel = document.getElementById("taxiCarousel");
      if (carousel) {
        carousel.addEventListener(
          "scroll",
          () => {
            const idx = Math.round(carousel.scrollLeft / Math.max(1, carousel.clientWidth));
            const cur = cat.destinations[idx];
            if (cur && cur.id !== state.taxiDestId) {
              state.taxiDestId = cur.id;
              document.querySelectorAll("#destQuickStrip .dest-chip").forEach((ch) => {
                ch.classList.toggle("is-active", ch.dataset.selectDest === cur.id);
              });
            }
          },
          { passive: true }
        );
      }
    } else {
      bodyEl.innerHTML = `
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--text-muted)">${esc(cat.intro)}</p>
        <div class="phrase-cards-stack">
          ${(cat.phrases || [])
            .map(
              (p) => `
              <div class="phrase-item-card">
                <p class="phrase-kr">${esc(p.kr)}</p>
                <p class="phrase-pron">${esc(p.pron)}</p>
                <p class="phrase-zh">${esc(p.zh)}</p>
              </div>`
            )
            .join("")}
        </div>
      `;
    }
  }

  // Lightbox
  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCaption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    lb.hidden = false;
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.hidden = true;
    lb.setAttribute("aria-hidden", "true");
  }

  // 海岸微光粒子背景畫布
  function initBusanCanvas() {
    const canvas = document.getElementById("busanCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      updateScrollCapsulePosition();
    });

    const particles = Array.from({ length: 20 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.1 - Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.018
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      if (state.motion && !document.hidden) {
        const isNight = state.theme === "night";
        for (const p of particles) {
          p.x += p.vx + Math.sin(p.phase) * 0.12;
          p.y += p.vy;
          p.phase += p.speed;
          if (p.y < -10) p.y = h + 10;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          const alpha = (0.14 + (Math.sin(p.phase) + 1) * 0.15).toFixed(3);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = isNight
            ? `rgba(125, 208, 245, ${alpha})`
            : `rgba(25, 116, 158, ${alpha})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function scrollToCard(itemId) {
    const el = document.getElementById(itemId);
    if (!el) return;
    const rail = document.getElementById("topStickyRail");
    const offset = rail ? rail.offsetHeight + 14 : 90;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    el.classList.add("is-highlighted");
    setTimeout(() => el.classList.remove("is-highlighted"), 1800);
  }

  // 事件綁定
  function bindEvents() {
    window.addEventListener("scroll", updateScrollCapsulePosition, { passive: true });

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      state.theme = state.theme === "night" ? "day" : "night";
      localStorage.setItem(STORAGE_KEYS.theme, state.theme);
      applyTheme();
      showToast(
        state.theme === "night"
          ? "☾ 已切換至「광안리 나이트 · 廣安大橋夜色」模式"
          : "☀ 已切換至「겨울바다 · 清透海玻璃日間」模式"
      );
    });

    document.getElementById("motionToggleBtn")?.addEventListener("click", () => {
      state.motion = !state.motion;
      localStorage.setItem(STORAGE_KEYS.motion, state.motion ? "on" : "off");
      applyMotion();
      showToast(state.motion ? "✦ 已開啟海岸動態效果" : "已暫停海岸動態效果");
    });

    document.getElementById("quickPhraseBtn")?.addEventListener("click", () => openPhraseModal("taxi"));

    // 點擊頂部膠囊列車軌道換色
    document.getElementById("scrollCapsuleTrack")?.addEventListener("click", () => {
      state.capsuleColorIdx = (state.capsuleColorIdx + 1) % CAPSULE_PALETTES.length;
      localStorage.setItem(STORAGE_KEYS.capsuleColor, String(state.capsuleColorIdx));
      applyCapsuleColor();
      showToast(`🚃 膠囊列車已換上「${CAPSULE_PALETTES[state.capsuleColorIdx].name}」塗裝！`);
    });

    document.getElementById("heroIllustrationFig")?.addEventListener("click", () => {
      openLightbox("./assets/hero-busan.jpg", "BUSAN COAST 2026｜海雲台白沙灣、摩天大樓、廣安大橋與天空膠囊列車");
    });

    // 底部懸浮 Dock
    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view, true));
    });

    document.getElementById("refreshWeatherBtn")?.addEventListener("click", syncBusanWeather);

    // 韓元匯率試算器
    document.getElementById("calcKrwInput")?.addEventListener("input", updateCalculatorOutput);
    document.getElementById("calcRateInput")?.addEventListener("input", updateCalculatorOutput);

    document.querySelectorAll("[data-krw-add], [data-krw-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById("calcKrwInput");
        if (!el) return;
        if (btn.hasAttribute("data-krw-set")) {
          el.value = btn.getAttribute("data-krw-set");
        } else {
          el.value = (parseFloat(el.value) || 0) + parseFloat(btn.getAttribute("data-krw-add"));
        }
        updateCalculatorOutput();
      });
    });

    // Modal 關閉
    document.getElementById("closePhraseModalBtn")?.addEventListener("click", closePhraseModal);
    document.getElementById("phraseModal")?.addEventListener("click", (e) => {
      if (e.target.id === "phraseModal") closePhraseModal();
    });
    document.getElementById("closeLightboxBtn")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePhraseModal();
        closeLightbox();
      }
    });

    // 全域委派
    document.addEventListener("click", (e) => {
      const dayChip = e.target.closest("[data-day]");
      if (dayChip) {
        selectDay(parseInt(dayChip.dataset.day, 10), true);
        return;
      }

      const gotoBtn = e.target.closest("[data-goto-day]");
      if (gotoBtn) {
        selectDay(parseInt(gotoBtn.dataset.gotoDay, 10), true);
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-day]");
      if (jumpBtn) {
        const d = parseInt(jumpBtn.dataset.jumpDay, 10);
        switchView("itinerary", false);
        selectDay(d, true);
        return;
      }

      const mapZoomBtn = e.target.closest("[data-map-zoom]");
      if (mapZoomBtn) {
        state.mapZoomId = mapZoomBtn.dataset.mapZoom || "all";
        const dayObj = DATA.days.find((d) => d.day === state.day);
        if (dayObj) renderHorizonExplorer(dayObj);
        return;
      }

      const hStop = e.target.closest("[data-h-stop]");
      if (hStop) {
        const nextIdx = parseInt(hStop.dataset.hStop, 10);
        state.selectedStopIdx = nextIdx;
        const dayObj = DATA.days.find((d) => d.day === state.day);
        const dayMap = dayObj && (window.BUSAN_DAY_MAPS || {})[String(dayObj.day)];
        if (dayMap && state.mapZoomId !== "all") {
          const preset = (dayMap.zoomPresets || []).find((p) => p.id === state.mapZoomId);
          const stopObj = (dayMap.stops || []).find((s) => s.idx === nextIdx);
          if (preset && stopObj) {
            const [vx, vy, vw, vh] = preset.vb.split(/\s+/).map(Number);
            if (stopObj.gx < vx || stopObj.gx > vx + vw || stopObj.gy < vy || stopObj.gy > vy + vh) {
              state.mapZoomId = "all";
            }
          }
        }
        if (dayObj) renderHorizonExplorer(dayObj);
        return;
      }

      const scrollItem = e.target.closest("[data-scroll-item]");
      if (scrollItem) {
        scrollToCard(scrollItem.dataset.scrollItem);
        return;
      }

      const copyBtn = e.target.closest("[data-copy-val]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copyVal, copyBtn.dataset.copyLbl);
        return;
      }

      const snapBtn = e.target.closest("[data-snap-cut]");
      if (snapBtn) {
        toggleLife4Cut(snapBtn.dataset.snapCut);
        return;
      }

      const frameSwatch = e.target.closest("[data-frame-theme]");
      if (frameSwatch) {
        state.cutFrameTheme = frameSwatch.dataset.frameTheme;
        localStorage.setItem(STORAGE_KEYS.cutFrame, state.cutFrameTheme);
        renderLife4CutsStudio();
        return;
      }

      const taxiBtn = e.target.closest("[data-open-taxi]");
      if (taxiBtn) {
        openPhraseModal("taxi", taxiBtn.dataset.openTaxi);
        return;
      }

      const phraseBtn = e.target.closest("[data-open-phrase]");
      if (phraseBtn) {
        openPhraseModal(phraseBtn.dataset.openPhrase);
        return;
      }

      const phraseCat = e.target.closest("[data-phrase-cat]");
      if (phraseCat) {
        state.phraseCatId = phraseCat.dataset.phraseCat;
        renderPhraseModal();
        return;
      }

      const destSelect = e.target.closest("[data-select-dest]");
      if (destSelect) {
        state.taxiDestId = destSelect.dataset.selectDest;
        scrollTaxiCarouselTo(state.taxiDestId, true);
        return;
      }

      const lbFig = e.target.closest("[data-lightbox-src]");
      if (lbFig) {
        openLightbox(lbFig.dataset.lightboxSrc, lbFig.dataset.lightboxCap);
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.matches("[data-precheck]")) {
        const cid = e.target.dataset.precheck;
        if (e.target.checked) state.preCheck.add(cid);
        else state.preCheck.delete(cid);
        saveJson(STORAGE_KEYS.preCheck, Array.from(state.preCheck));
        renderPreTripChecklist();
      }
    });
  }

  function init() {
    applyTheme();
    applyMotion();
    applyCapsuleColor();
    updateTripStatusBanner();
    renderTopDayPills();
    renderHeroChaptersActive();
    renderItineraryDay();
    updateDockCutBadge();
    bindEvents();
    initBusanCanvas();
    updateScrollCapsulePosition();
    syncBusanWeather();
    syncKrwExchangeRate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
