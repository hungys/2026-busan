import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_PDF = path.join(ROOT, "busan-2026-winter-mobile.pdf");
const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "busan-kpdf-"));
const TMP_HTML = path.join(TMP_DIR, "mobile-handbook.html");
const CHROME_PROFILE = path.join(TMP_DIR, "chrome-profile");

const dataCode = fs.readFileSync(path.join(ROOT, "assets/data.js"), "utf8");
const dayMapsCode = fs.readFileSync(path.join(ROOT, "assets/day-maps.js"), "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(dataCode, sandbox);
vm.runInContext(dayMapsCode, sandbox);
const DATA = sandbox.window.BUSAN_DATA;
const DAY_MAPS = sandbox.window.BUSAN_DAY_MAPS || {};

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function imgDataUri(relPath) {
  const clean = relPath.replace(/^\.?\//, "");
  const full = path.join(ROOT, clean);
  const b64 = fs.readFileSync(full).toString("base64");
  return `data:image/jpeg;base64,${b64}`;
}

function naverUrl(q) {
  return `https://map.naver.com/p/search/${encodeURIComponent(q)}`;
}

function googleUrl(q) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

function renderItemLinks(it) {
  const links = [];
  if (it.links) {
    it.links.forEach((l) => {
      links.push(`<a href="${esc(l.url)}" class="link-pill ${l.primary ? "is-primary" : ""}">${esc(l.label)}</a>`);
    });
  }
  if (it.naverQuery) {
    links.push(`<a href="${naverUrl(it.naverQuery)}" class="link-pill is-pine">Naver Map ↗</a>`);
  }
  if (it.googleQuery) {
    links.push(`<a href="${googleUrl(it.googleQuery)}" class="link-pill">Google Maps ↗</a>`);
  }
  return links.length ? `<div class="links-row">${links.join("")}</div>` : "";
}

function renderPdfTransitHtml(it) {
  if (!it.transit || !it.transit.route) return "";
  const mode = it.transit.mode || "walk";
  return `<div class="pdf-transit-bar mode-${esc(mode)}"><span class="pdf-tp-badge">${esc(it.transit.tag || "預計交通")}</span><span class="pdf-tp-route">${esc(it.transit.route)}</span></div>`;
}

function renderPdfScheduleItem(it) {
  const style = it.cardStyle || "venue";
  const transitHtml = renderPdfTransitHtml(it);
  const codesHtml =
    it.codes && it.codes.length
      ? `<div class="codes-row">${it.codes
          .map((c) => `<span class="code-box"><span class="code-lbl">${esc(c.label)}</span> <strong>${esc(c.value)}</strong></span>`)
          .join("")}</div>`
      : "";
  const tipHtml = it.tip ? `<div class="tip-box"><span class="tip-tag">LOCAL TIP</span>${esc(it.tip)}</div>` : "";
  const linksHtml = renderItemLinks(it);

  if (style === "ticket" || style === "poster-ticket") {
    const tm = it.ticketMeta || {};
    const icon = it.cat === "flight" ? "✈" : it.id.includes("capsule") ? "🚃" : "✦";
    const artHtml =
      style === "poster-ticket" && it.art
        ? `<div class="poster-art"><img src="${imgDataUri(it.art.src)}" alt="${esc(it.art.caption)}" /></div>`
        : "";
    return `
      <div class="tk-card avoid-break ${it.cat === "sight" ? "is-coral" : ""}">
        ${artHtml}
        <div class="tk-band">
          <span>${esc(tm.type || it.catLabel)}</span>
          <span>${esc(it.time)} · ${esc(it.period)}</span>
        </div>
        <div class="tk-route">
          <div>
            <div class="tk-code">${esc(tm.fromCode)}</div>
            <div class="tk-sub">${esc(tm.fromName)}</div>
          </div>
          <div class="tk-mid">── ${icon} ──</div>
          <div>
            <div class="tk-code">${esc(tm.toCode)}</div>
            <div class="tk-sub">${esc(tm.toName)}</div>
          </div>
          <div class="tk-box">
            <div class="tk-box-lbl">CODE</div>
            <div class="tk-box-val">${esc(tm.flightNo)}</div>
          </div>
        </div>
        <div class="tk-perf"><div class="tk-perf-line"></div></div>
        <div class="tk-body">
          <h3 class="it-title">${esc(it.title)}</h3>
          ${it.subtitle ? `<div class="it-sub">${esc(it.subtitle)}</div>` : ""}
          ${transitHtml}
          <p class="it-desc">${esc(it.desc)}</p>
          ${codesHtml}
          ${tipHtml}
          ${linksHtml}
          <div class="tk-barcode-row">
            <div class="tk-bars"></div>
            <span class="tk-serial">${esc(tm.serial || "BUSAN-2026")}</span>
          </div>
        </div>
      </div>
    `;
  }

  if (style === "poster" && it.art) {
    return `
      <div class="ps-card avoid-break">
        <div class="poster-art">
          <img src="${imgDataUri(it.art.src)}" alt="${esc(it.art.caption)}" />
          <span class="ps-float-tag">${esc(it.posterTag || it.catLabel)}</span>
          <span class="ps-float-time">${esc(it.time)}</span>
        </div>
        <div class="ps-body">
          <div class="row-between">
            <span class="cat-kicker">${esc(it.catLabel)}</span>
            ${it.badge ? `<span class="badge-tag">${esc(it.badge)}</span>` : ""}
          </div>
          <h3 class="it-title">${esc(it.title)}</h3>
          ${it.subtitle ? `<div class="it-sub">${esc(it.subtitle)}</div>` : ""}
          ${transitHtml}
          <p class="it-desc">${esc(it.desc)}</p>
          ${codesHtml}
          ${tipHtml}
          ${linksHtml}
        </div>
      </div>
    `;
  }

  return `
    <div class="vn-card avoid-break phase-${esc(it.phase || "midday")}">
      <div class="row-between">
        <div>
          <span class="time-pill">${esc(it.time)}</span>
          <span class="cat-kicker">${esc(it.catLabel)}</span>
        </div>
        ${it.badge ? `<span class="badge-tag">${esc(it.badge)}</span>` : ""}
      </div>
      <h3 class="it-title">${esc(it.title)}</h3>
      ${it.subtitle ? `<div class="it-sub">${esc(it.subtitle)}</div>` : ""}
      ${transitHtml}
      <p class="it-desc">${esc(it.desc)}</p>
      ${codesHtml}
      ${tipHtml}
      ${linksHtml}
    </div>
  `;
}

function renderPdfHtml() {
  const heroUri = imgDataUri("assets/hero-busan.jpg");
  const overviewMapUri = imgDataUri("assets/busan-overview-map.jpg");

  const daysSummaryRows = DATA.days
    .map(
      (d) => `
      <div class="toc-day-row">
        <div class="toc-num">${esc(d.numeral)}</div>
        <div class="toc-body">
          <div class="toc-meta">${esc(d.dateFull)} · ${esc(d.krArea)}</div>
          <div class="toc-title">${esc(d.title)}</div>
          <div class="toc-hi">${esc(d.highlights.join(" · "))}</div>
        </div>
      </div>`
    )
    .join("");

  const summaryCardsHtml = (DATA.travelSummary || [])
    .map((v) => {
      const linksHtml = renderItemLinks(v);
      return `
      <div class="pdf-card avoid-break">
        <div class="row-between">
          <span class="cat-kicker">${esc(v.category)}</span>
          <span class="mono-muted">${esc(v.day)}</span>
        </div>
        <div class="card-title">${esc(v.title)}</div>
        ${v.detail ? `<div style="font-size:9.8px;color:#3A5066;margin-bottom:4px">${esc(v.detail)}</div>` : ""}
        ${
          v.codes && v.codes.length
            ? `<div class="codes-row">${v.codes
                .map((c) => `<span class="code-box"><span class="code-lbl">${esc(c.label)}</span> <strong>${esc(c.value)}</strong></span>`)
                .join("")}</div>`
            : ""
        }
        ${linksHtml}
      </div>`;
    })
    .join("");

function renderPdfDayRouteMap(d) {
  const m = DAY_MAPS[String(d.day)];
  if (!m) return "";
  const stops = m.stops || [];
  const routePts = stops.map((s) => `${s.gx},${s.gy}`).join(" ");
  const labelsSvg = (m.labels || [])
    .map((lb) => {
      const fill = lb.kind === "sea" ? "#1A688B" : lb.kind === "sub" ? "#1B7A4E" : "#395367";
      return `<text x="${lb.x}" y="${lb.y}" text-anchor="middle" font-size="11" font-weight="700" fill="${fill}" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">${esc(lb.text)}</text>`;
    })
    .join("");
  const pinsSvg = stops
    .map((s, idx) => {
      const fill = idx === 0 ? "#E05646" : "#10324A";
      if (s.isOriginBadge) {
        const bw = 98;
        const bh = 22;
        const bx = Math.min(592 - bw, Math.max(8, s.x - bw * 0.65));
        const by = Math.max(6, s.y - bh / 2);
        return `<g><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="11" fill="${fill}" stroke="#FFFFFF" stroke-width="2" /><text x="${bx + bw / 2}" y="${by + 14.8}" text-anchor="middle" font-size="10.2" font-weight="800" fill="#FFFFFF">① 海雲台出發 ↗</text></g>`;
      }
      const leader =
        Math.hypot(s.x - s.gx, s.y - s.gy) > 2.2
          ? `<line x1="${s.gx}" y1="${s.gy}" x2="${s.x}" y2="${s.y}" stroke="#10324A" stroke-width="1.2" opacity="0.45" />`
          : "";
      return `${leader}<g transform="translate(${s.x},${s.y})"><circle r="11" fill="${fill}" stroke="#FFFFFF" stroke-width="2.4" /><text y="3.8" text-anchor="middle" font-size="10.4" font-weight="800" fill="#FFFFFF">${s.idx}</text></g>`;
    })
    .join("");

  const chipsHtml = stops
    .map(
      (s, idx) => `
      <div class="pdf-rmap-chip">
        <span class="pdf-rmap-no ${idx === 0 ? "is-first" : ""}">${s.idx}</span>
        <span class="pdf-rmap-lbl">${esc(s.short || s.label)}</span>
      </div>`
    )
    .join("");

  return `
    <div class="pdf-rmap-card avoid-break">
      <div class="row-between" style="margin-bottom:5px">
        <span class="kicker">TODAY'S ROUTE MAP · 今日路線與方位圖</span>
        <span class="mono-muted">REAL GPS VECTOR</span>
      </div>
      <div class="pdf-rmap-stage">
        <svg viewBox="0 0 600 360" style="display:block;width:100%;height:auto">
          <rect width="600" height="360" fill="#CBE4F2" />
          <path d="${m.land}" fill="#F9FBFD" stroke="#94BED6" stroke-width="1.2" />
          ${m.park ? `<path d="${m.park}" fill="#E1F0E5" />` : ""}
          ${m.beach ? `<path d="${m.beach}" fill="#F6E3BA" stroke="#E5CA8E" stroke-width="0.8" />` : ""}
          ${m.minor ? `<path d="${m.minor}" fill="none" stroke="#E2EAF0" stroke-width="1.1" stroke-linecap="round" />` : ""}
          ${m.major ? `<path d="${m.major}" fill="none" stroke="#CBD8E3" stroke-width="2.0" stroke-linecap="round" />` : ""}
          ${m.bridge ? `<path d="${m.bridge}" fill="none" stroke="#E3935B" stroke-width="2.8" stroke-linecap="round" />` : ""}
          ${m.subway ? `<path d="${m.subway}" fill="none" stroke="#2BA05A" stroke-width="1.7" stroke-dasharray="5 3" />` : ""}
          ${m.specialRail ? `<path d="${m.specialRail}" fill="none" stroke="#D9534F" stroke-width="2.0" stroke-dasharray="3.2 2.8" />` : ""}
          <polyline points="${routePts}" fill="none" stroke="#175E85" stroke-width="2.3" stroke-dasharray="6 4" stroke-linecap="round" stroke-linejoin="round" />
          ${labelsSvg}
          ${pinsSvg}
        </svg>
      </div>
      <div class="pdf-rmap-grid">
        ${chipsHtml}
      </div>
    </div>
  `;
}

  const daysSectionsHtml = DATA.days
    .map((d) => {
      const routeMapHtml = renderPdfDayRouteMap(d);
      const itemsHtml = d.items.map((it) => renderPdfScheduleItem(it)).join("");
      return `
        <section class="page-break">
          <div class="day-banner avoid-break">
            <div class="row-between">
              <div class="day-num-wrap">
                <span class="day-num">${esc(d.numeral)}</span>
                <span class="day-kr">${esc(d.krArea)} · ${esc(d.area)}</span>
              </div>
              <span class="area-pill">${esc(d.dateFull)} · ${esc(d.weekday)}</span>
            </div>
            <h2 class="day-title">${esc(d.title)}</h2>
            <p class="day-sum">${esc(d.summary)}</p>
            <div class="weather-bar">
              <div><strong>☀ ${esc(d.weather.location)}</strong> · 預估 ${d.weather.fallbackMin}°–${d.weather.fallbackMax}°C（${esc(d.weather.windNote)}）</div>
              <div style="margin-top:3px"><strong>穿搭公式：</strong>${esc(d.weather.outfit)}</div>
            </div>
          </div>
          ${routeMapHtml}
          <div class="feed-stack">
            ${itemsHtml}
          </div>
        </section>
      `;
    })
    .join("");

  const taxiCardsHtml = DATA.phraseCategories[0].destinations
    .map(
      (t) => `
      <div class="taxi-pdf-card avoid-break">
        <div class="row-between">
          <span class="taxi-tag">🚕 ${esc(t.short)}</span>
          <span class="mono-muted">${esc(t.stepTag)}</span>
        </div>
        <div class="taxi-kr-big">${esc(t.krTitle)}</div>
        <div class="taxi-kr-sub">${esc(t.krSub)}</div>
        <div class="taxi-kr-addr">${esc(t.address)}</div>
        ${t.zhHint ? `<div style="margin-top:3px;font-size:8.9px;color:#5A7085">${esc(t.zhHint)}</div>` : ""}
      </div>`
    )
    .join("");

  const diningPhrases = [
    ...DATA.phraseCategories[1].phrases.slice(0, 4),
    ...DATA.phraseCategories[2].phrases.slice(0, 2)
  ]
    .map(
      (p) => `
      <div class="phrase-row avoid-break">
        <div class="ph-kr">${esc(p.kr)}</div>
        <div class="ph-zh">${esc(p.zh)} <span class="mono-muted">(${esc(p.pron)})</span></div>
      </div>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <title>BUSAN COAST 2026｜釜山・冬日海岸誌 (手機版 PDF)</title>
  <style>
    @page {
      size: 112mm 218mm;
      margin: 7mm 7mm 8mm 7mm;
    }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      background: #EEF4F8;
      color: #0F2336;
      font-family: "PingFang TC", "Apple SD Gothic Neo", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 11px;
      line-height: 1.54;
    }
    .page-break { page-break-before: always; break-before: page; }
    .avoid-break { page-break-inside: avoid; break-inside: avoid; }
    .kicker {
      font-family: "SF Mono", "Menlo", monospace;
      font-size: 8.2px;
      letter-spacing: 0.13em;
      color: #19749E;
      text-transform: uppercase;
      font-weight: 700;
    }
    .cover-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 6px;
      border-bottom: 1px solid rgba(15,61,94,0.14);
      margin-bottom: 8px;
    }
    .flight-tag {
      background: #0F3D5E;
      color: #FFFFFF;
      border-radius: 5px;
      padding: 2px 7px;
      font-family: "SF Mono", "Menlo", monospace;
      font-weight: 700;
      font-size: 8.8px;
    }
    .cover-kr {
      font-family: "Apple SD Gothic Neo", sans-serif;
      color: #19749E;
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      margin-bottom: 2px;
    }
    .cover-title-row {
      display: flex;
      align-items: baseline;
      gap: 7px;
      margin-bottom: 2px;
    }
    .cover-en {
      font-family: -apple-system, "Helvetica Neue", sans-serif;
      font-size: 27px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0F3D5E;
      line-height: 1.05;
    }
    .cover-zh {
      font-size: 16.5px;
      font-weight: 700;
      color: #0F2336;
    }
    .cover-date {
      font-family: "SF Mono", "Menlo", monospace;
      font-size: 8.8px;
      color: #5C748A;
      margin-bottom: 8px;
    }
    .cover-art {
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid rgba(15,61,94,0.14);
      margin-bottom: 9px;
      background: #FFFFFF;
    }
    .cover-art img { display: block; width: 100%; height: auto; }
    .toc-box {
      background: #FFFFFF;
      border: 1px solid rgba(15,61,94,0.12);
      border-radius: 12px;
      padding: 8px 11px;
    }
    .toc-day-row {
      display: flex;
      gap: 9px;
      padding: 5px 0;
      border-bottom: 1px dashed rgba(15,61,94,0.12);
    }
    .toc-day-row:last-child { border-bottom: none; padding-bottom: 1px; }
    .toc-num {
      font-family: -apple-system, sans-serif;
      font-size: 17px;
      font-weight: 800;
      color: #E05646;
      line-height: 1.1;
      padding-top: 2px;
    }
    .toc-meta { font-family: "SF Mono", "Apple SD Gothic Neo", monospace; font-size: 8.8px; color: #19749E; font-weight: 700; }
    .toc-title { font-size: 11.2px; font-weight: 700; margin: 1px 0; }
    .toc-hi { font-size: 9.2px; color: #4A6075; line-height: 1.36; }

    .sec-head {
      margin-bottom: 10px;
      padding-bottom: 6px;
      border-bottom: 1.8px solid #0F3D5E;
    }
    .sec-title { margin: 2px 0 0; font-size: 16px; font-weight: 800; }

    .pdf-card {
      background: #FFFFFF;
      border: 1px solid rgba(15,61,94,0.13);
      border-radius: 12px;
      padding: 10px 11px;
      margin-bottom: 8px;
    }
    .row-between {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
    }
    .cat-kicker {
      font-family: "SF Mono", "Menlo", monospace;
      font-size: 8.8px;
      font-weight: 700;
      color: #19749E;
    }
    .time-pill {
      display: inline-block;
      padding: 1.5px 6px;
      border-radius: 5px;
      background: #EEF4F8;
      font-family: "SF Mono", "Menlo", monospace;
      font-size: 9px;
      font-weight: 700;
      margin-right: 5px;
    }
    .badge-tag {
      font-family: "SF Mono", "Menlo", monospace;
      font-size: 8.5px;
      font-weight: 700;
      padding: 1.5px 7px;
      border-radius: 99px;
      background: rgba(25,116,158,0.11);
      color: #0F3D5E;
    }
    .mono-muted { font-family: "SF Mono", "Menlo", monospace; font-size: 8.8px; color: #6E8499; }
    .card-title { font-size: 12.6px; font-weight: 700; margin-bottom: 4px; }

    .day-banner {
      background: #FFFFFF;
      border: 1px solid rgba(15,61,94,0.14);
      border-radius: 13px;
      padding: 11px 12px;
      margin-bottom: 10px;
    }
    .day-num-wrap { display: flex; align-items: baseline; gap: 7px; }
    .day-num { font-size: 22px; font-weight: 800; color: #E05646; line-height: 1; }
    .day-kr { font-family: "Apple SD Gothic Neo", "PingFang TC", sans-serif; font-size: 11px; font-weight: 700; color: #0F3D5E; }
    .area-pill { background: rgba(25,116,158,0.12); color: #0F3D5E; padding: 2px 8px; border-radius: 99px; font-family: "SF Mono", monospace; font-size: 8.8px; font-weight: 700; }
    .day-title { font-size: 14.5px; font-weight: 800; margin: 5px 0 4px; line-height: 1.32; }
    .day-sum { margin: 0 0 7px; font-size: 10.2px; color: #3A5066; }
    .weather-bar {
      background: #EEF4F8;
      border-radius: 8px;
      padding: 7px 9px;
      font-size: 9.5px;
      color: #3A5066;
    }

    .feed-stack { display: flex; flex-direction: column; gap: 9px; }

    /* Daily Vector Route Map Card in PDF */
    .pdf-rmap-card {
      background: #FFFFFF;
      border: 1px solid rgba(15,61,94,0.14);
      border-radius: 13px;
      padding: 9px 10px 10px;
      margin-bottom: 10px;
    }
    .pdf-rmap-stage {
      border-radius: 9px;
      overflow: hidden;
      border: 1px solid rgba(15,61,94,0.18);
      margin-bottom: 7px;
      background: #CBE4F2;
    }
    .pdf-rmap-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 5px;
    }
    .pdf-rmap-chip {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 3.5px 6px;
      border-radius: 7px;
      background: #F3F8FB;
      border: 1px solid rgba(15,61,94,0.1);
      min-width: 0;
    }
    .pdf-rmap-no {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #10324A;
      color: #FFFFFF;
      font-family: "SF Mono", monospace;
      font-size: 7.8px;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .pdf-rmap-no.is-first { background: #E05646; }
    .pdf-rmap-lbl {
      font-size: 8.8px;
      font-weight: 700;
      color: #0F2336;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Ticket Card in PDF */
    .tk-card {
      background: #FFFFFF;
      border: 1.2px solid rgba(15,61,94,0.24);
      border-radius: 13px;
      overflow: hidden;
    }
    .tk-band {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 11px;
      background: linear-gradient(90deg, #0F3D5E, #19749E);
      color: #FFFFFF;
      font-family: "SF Mono", "Menlo", monospace;
      font-size: 8.5px;
      font-weight: 700;
    }
    .tk-card.is-coral .tk-band {
      background: linear-gradient(90deg, #C9493A, #E07050);
    }
    .tk-route {
      display: grid;
      grid-template-columns: 1fr auto 1fr auto;
      align-items: center;
      gap: 6px;
      padding: 9px 11px 7px;
    }
    .tk-code { font-size: 16px; font-weight: 800; color: #0F2336; line-height: 1.1; }
    .tk-sub { font-size: 8.6px; color: #6E8499; margin-top: 1px; }
    .tk-mid { font-family: "SF Mono", monospace; font-size: 10px; color: #19749E; }
    .tk-box {
      padding: 4px 8px;
      border-radius: 7px;
      background: #EEF4F8;
      text-align: center;
    }
    .tk-box-lbl { font-family: "SF Mono", monospace; font-size: 7.5px; color: #6E8499; }
    .tk-box-val { font-family: "SF Mono", monospace; font-size: 11px; font-weight: 800; color: #0F3D5E; }
    .tk-card.is-coral .tk-box { background: rgba(224,86,70,0.1); }
    .tk-card.is-coral .tk-box-val { color: #E05646; }
    .tk-perf { position: relative; height: 12px; display: flex; align-items: center; }
    .tk-perf::before, .tk-perf::after {
      content: "";
      position: absolute;
      top: 50%;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #EEF4F8;
      border: 1px solid rgba(15,61,94,0.22);
      transform: translateY(-50%);
    }
    .tk-perf::before { left: -7px; }
    .tk-perf::after { right: -7px; }
    .tk-perf-line { width: 100%; border-top: 1.3px dashed rgba(15,61,94,0.25); margin: 0 8px; }
    .tk-body { padding: 5px 11px 10px; }
    .tk-barcode-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 7px;
      padding-top: 6px;
      border-top: 1px solid rgba(15,61,94,0.1);
    }
    .tk-bars {
      height: 12px;
      width: 82px;
      opacity: 0.4;
      background: repeating-linear-gradient(90deg, #0F2336 0px, #0F2336 1.5px, transparent 1.5px, transparent 3.5px, #0F2336 3.5px, #0F2336 4.5px, transparent 4.5px, transparent 7px);
    }
    .tk-serial { font-family: "SF Mono", monospace; font-size: 8.2px; color: #6E8499; letter-spacing: 0.08em; }

    /* Poster Card in PDF */
    .ps-card {
      background: #FFFFFF;
      border: 1px solid rgba(15,61,94,0.14);
      border-radius: 13px;
      overflow: hidden;
    }
    .poster-art { position: relative; }
    .poster-art img { display: block; width: 100%; height: auto; }
    .ps-float-tag {
      position: absolute;
      top: 7px;
      left: 8px;
      padding: 2px 8px;
      border-radius: 99px;
      background: rgba(11,27,43,0.78);
      color: #FFFFFF;
      font-family: "SF Mono", monospace;
      font-size: 8px;
      font-weight: 700;
    }
    .ps-float-time {
      position: absolute;
      top: 7px;
      right: 8px;
      padding: 2px 7px;
      border-radius: 99px;
      background: rgba(255,255,255,0.9);
      color: #0F2336;
      font-family: "SF Mono", monospace;
      font-size: 8.5px;
      font-weight: 700;
    }
    .ps-body { padding: 9px 11px 10px; }

    /* Venue Card in PDF */
    .vn-card {
      background: #FFFFFF;
      border: 1px solid rgba(15,61,94,0.13);
      border-left: 3.5px solid #19749E;
      border-radius: 11px;
      padding: 9px 11px;
    }
    .vn-card.phase-midday { border-left-color: #296E5D; }
    .vn-card.phase-sunset { border-left-color: #E05646; }
    .vn-card.phase-night { border-left-color: #68579E; }

    .it-title { margin: 2px 0 1px; font-size: 13px; font-weight: 800; color: #0F2336; }
    .it-sub { font-family: "Apple SD Gothic Neo", "PingFang TC", sans-serif; font-size: 9.5px; color: #6E8499; margin-bottom: 5px; }
    .pdf-transit-bar {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      margin: 0 0 6px;
      padding: 4px 7px;
      border-radius: 6px;
      background: #F3F8FB;
      border: 1px solid rgba(15,61,94,0.12);
      font-size: 9.3px;
      line-height: 1.38;
    }
    .pdf-tp-badge {
      display: inline-block;
      padding: 1px 6px;
      border-radius: 99px;
      background: rgba(15,61,94,0.11);
      color: #0F3D5E;
      font-size: 8.4px;
      font-weight: 700;
      white-space: nowrap;
    }
    .pdf-tp-route { color: #2E455B; font-weight: 600; flex: 1; min-width: 0; }
    .pdf-transit-bar.mode-metro, .pdf-transit-bar.mode-lightrail {
      background: rgba(27,122,78,0.08);
      border-color: rgba(27,122,78,0.24);
    }
    .pdf-transit-bar.mode-metro .pdf-tp-badge, .pdf-transit-bar.mode-lightrail .pdf-tp-badge {
      background: #1B7A4E;
      color: #FFFFFF;
    }
    .pdf-transit-bar.mode-taxi, .pdf-transit-bar.mode-metro-taxi {
      background: rgba(224,86,70,0.09);
      border-color: rgba(224,86,70,0.28);
    }
    .pdf-transit-bar.mode-taxi .pdf-tp-badge, .pdf-transit-bar.mode-metro-taxi .pdf-tp-badge {
      background: #E05646;
      color: #FFFFFF;
    }
    .pdf-transit-bar.mode-capsule, .pdf-transit-bar.mode-shuttle {
      background: rgba(24,106,146,0.09);
      border-color: rgba(24,106,146,0.25);
    }
    .pdf-transit-bar.mode-capsule .pdf-tp-badge, .pdf-transit-bar.mode-shuttle .pdf-tp-badge {
      background: #186A92;
      color: #FFFFFF;
    }
    .it-desc { margin: 0 0 5px; font-size: 10.3px; color: #3A5066; }

    .codes-row { display: flex; flex-wrap: wrap; gap: 5px; margin: 5px 0; }
    .code-box {
      display: inline-block;
      padding: 3px 7px;
      border-radius: 6px;
      background: #EEF4F8;
      border: 1px dashed rgba(15,61,94,0.25);
      font-size: 9.4px;
    }
    .code-box strong { font-family: "Apple SD Gothic Neo", "SF Mono", sans-serif; color: #0F3D5E; }
    .code-lbl { color: #6E8499; margin-right: 3px; }

    .tip-box {
      margin: 5px 0;
      padding: 6px 8px;
      background: #F3F8FB;
      border: 1px solid rgba(15,61,94,0.11);
      border-radius: 6px;
      font-size: 9.5px;
      color: #3A5066;
    }
    .tip-tag {
      display: inline-block;
      margin-right: 5px;
      padding: 0.5px 5px;
      border-radius: 4px;
      background: rgba(25,116,158,0.13);
      color: #0F3D5E;
      font-family: "SF Mono", monospace;
      font-size: 8px;
      font-weight: 700;
    }

    .links-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; }
    .link-pill {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 99px;
      border: 1px solid rgba(15,61,94,0.18);
      background: #FFFFFF;
      color: #0F3D5E;
      text-decoration: none;
      font-size: 9.2px;
      font-weight: 700;
    }
    .link-pill.is-primary { background: #0F3D5E; border-color: #0F3D5E; color: #FFFFFF; }
    .link-pill.is-pine { background: rgba(41,110,93,0.11); border-color: rgba(41,110,93,0.25); color: #245E4F; }

    .taxi-grid { display: grid; gap: 7px; }
    .taxi-pdf-card {
      background: #FFFFFF;
      border: 1.2px solid rgba(15,61,94,0.18);
      border-radius: 11px;
      padding: 8px 10px;
    }
    .taxi-tag { font-size: 9.5px; font-weight: 700; color: #E05646; }
    .taxi-kr-big { font-family: "Apple SD Gothic Neo", sans-serif; font-size: 15px; font-weight: 800; color: #0F2336; margin-top: 2px; }
    .taxi-kr-sub { font-family: "Apple SD Gothic Neo", sans-serif; font-size: 9.6px; color: #19749E; font-weight: 700; margin: 1px 0 2px; }
    .taxi-kr-addr { font-family: "Apple SD Gothic Neo", sans-serif; font-size: 9.8px; color: #4A6075; }

    .phrase-row {
      background: #FFFFFF;
      border: 1px solid rgba(15,61,94,0.13);
      border-radius: 9px;
      padding: 7px 10px;
      margin-bottom: 6px;
    }
    .ph-kr { font-family: "Apple SD Gothic Neo", sans-serif; font-size: 13px; font-weight: 800; }
    .ph-zh { font-size: 9.6px; color: #3A5066; }
  </style>
</head>
<body>
  <section class="cover-wrap">
    <div class="cover-top">
      <span class="kicker">ISSUE 2026.12 · 35.1587°N 129.1604°E</span>
      <span class="flight-tag">TPE ✈ PUS · 4D3N</span>
    </div>
    <div class="cover-kr">부산 겨울바다 여행 매거진 · COASTAL ARCHIVE</div>
    <div class="cover-title-row">
      <span class="cover-en">BUSAN</span>
      <span class="cover-zh">/ 釜山・冬日海岸誌</span>
    </div>
    <div class="cover-date">2026.12.28 MON — 12.31 THU · 歲末跨年四日離線旅冊</div>

    <div class="cover-art">
      <img src="${heroUri}" alt="釜山海岸主視覺" />
    </div>

    <div class="toc-box">
      <div class="kicker" style="margin-bottom:4px">4-DAY CHAPTERS · 四日海岸章節</div>
      ${daysSummaryRows}
    </div>
  </section>

  <section class="page-break">
    <div class="sec-head">
      <div class="kicker">FLIGHTS, STAY &amp; COASTAL MAP</div>
      <h2 class="sec-title">航班連泊總覽 ＆ 釜山海岸全圖</h2>
    </div>
    ${summaryCardsHtml}

    <div class="pdf-card avoid-break">
      <div class="kicker" style="margin-bottom:4px">BUSAN COASTLINE &amp; TRANSIT STRATEGY</div>
      <div class="cover-art" style="margin-bottom:6px">
        <img src="${overviewMapUri}" alt="釜山海岸全圖" />
      </div>
      <div style="font-size:9.7px;color:#3A5066;line-height:1.5">
        <div><strong>🚇 機場往返主力：</strong>金海輕軌「機場站」⇄「沙上站」轉地鐵 2 號線直達「海雲台站」（約 65–70 分鐘；海雲台站 5 號出口側有電梯）。</div>
        <div style="margin-top:3px"><strong>🚇 市區地鐵＋🚕 5 段計程車：</strong>海雲台往返田浦、廣安里、南浦均搭地鐵 1、2 號線；D2 早晨往青沙浦膠囊站，以及 D3 西釜山（土城→甘川洞→松島→影島 Burger Yo→南浦）搭配 Uber / Kakao T。</div>
      </div>
    </div>
  </section>

  ${daysSectionsHtml}

  <section class="page-break">
    <div class="sec-head">
      <div class="kicker">KOREAN TAXI FLASHCARDS · 5 PLANNED LEGS</div>
      <h2 class="sec-title">預計搭乘計程車路段・韓文司機手牌</h2>
    </div>
    <p style="margin:0 0 8px;font-size:10px;color:#3A5066"><strong>기사님, 여기로 가주세요.</strong>（司機先生，請載我們到這裡）</p>
    <div class="taxi-grid">
      ${taxiCardsHtml}
    </div>
  </section>

  <section class="page-break">
    <div class="sec-head">
      <div class="kicker">DINING, TAX REFUND &amp; EMERGENCY</div>
      <h2 class="sec-title">點餐退稅韓文 ＆ 緊急聯絡電話</h2>
    </div>
    ${diningPhrases}

    <div class="pdf-card avoid-break" style="margin-top:10px">
      <div class="kicker" style="margin-bottom:4px">EMERGENCY CONTACTS · 緊急聯絡資訊</div>
      <div style="font-size:10.2px;line-height:1.65">
        <div><strong>駐釜山辦事處：</strong>+82-51-463-7965</div>
        <div><strong>急難救助專線：</strong>+82-10-4537-7961</div>
        <div><strong>韓國警察報案：</strong>112 ／ <strong>救護火警：</strong>119</div>
        <div><strong>韓國觀光公社 24H 中文專線：</strong>1330</div>
      </div>
    </div>
  </section>
</body>
</html>`;
}

fs.writeFileSync(TMP_HTML, renderPdfHtml(), "utf8");

try {
  execFileSync(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    [
      "--headless",
      `--user-data-dir=${CHROME_PROFILE}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-sync",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--print-to-pdf=${OUT_PDF}`,
      `file://${TMP_HTML}`
    ],
    { stdio: "inherit", timeout: 15000 }
  );
  const stat = fs.statSync(OUT_PDF);
  console.log(`SUCCESS: Generated ${OUT_PDF} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
} finally {
  fs.rmSync(TMP_DIR, { recursive: true, force: true });
}
