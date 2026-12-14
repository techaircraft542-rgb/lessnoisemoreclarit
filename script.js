(() => {
  "use strict";

  const MATCH_DURATION_MS = 3.75 * 60 * 60 * 1000;
  const CLOCK_TICK_MS = 30 * 1000;
  const WIKI_SYNC_MS = 5 * 60 * 1000;
  const WIKI_API_URL =
    "https://en.wikipedia.org/w/api.php?action=parse&page=2026%E2%80%9327_Big_Bash_League_season&prop=wikitext&format=json&origin=*";

  const TEAM_META = {
    Renegades: {
      code: "REN",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="#E4002B"/><path d="M8 6.5h5.2c2.3 0 3.8 1.2 3.8 3.2 0 1.4-.8 2.4-2 2.9l2.4 4.9h-2.7l-2.1-4.5H10.5v4.5H8V6.5zm2.5 4.6h2.4c1 0 1.6-.5 1.6-1.4s-.6-1.3-1.6-1.3h-2.4v2.7z" fill="#fff"/></svg>`
    },
    "Perth Scorchers": {
      code: "SCO",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#F36F21"/><path d="M12.7 5c.6 2.6-.5 4.2-2 5.7-1.1 1.1-1.7 2.2-1.7 3.6 0 2.1 1.6 3.7 3.6 3.7 2.3 0 3.9-1.8 3.9-4.2 0-2.6-1.7-4.9-3.8-8.8z" fill="#FFE082"/><circle cx="12.2" cy="14.5" r="2.1" fill="#D84315"/></svg>`
    },
    "Brisbane Heat": {
      code: "HEA",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L4 5.5v6.2c0 5 3.4 9.2 8 10.3 4.6-1.1 8-5.3 8-10.3V5.5L12 2z" fill="#00A8B5"/><path d="M8.5 7.5h2.2v3.4h2.6V7.5h2.2v9h-2.2v-3.5h-2.6v3.5H8.5v-9z" fill="#fff"/></svg>`
    },
    "Sydney Sixers": {
      code: "SIX",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#18181B"/><circle cx="12" cy="12" r="8.2" fill="none" stroke="#EC008C" stroke-width="2.4"/><path d="M14.8 8.3c-.6-.4-1.4-.6-2.3-.6-2.4 0-4 1.8-4 4.5 0 2.6 1.5 4.2 3.8 4.2 2 0 3.4-1.3 3.4-3.1 0-1.7-1.2-2.9-3-2.9-1 0-1.8.4-2.3 1 .2-1.4 1-2.2 2.2-2.2.7 0 1.2.2 1.6.5l.6-1.4zm-2.5 3.6c.9 0 1.5.6 1.5 1.4 0 .9-.6 1.5-1.5 1.5s-1.5-.6-1.5-1.5c0-.8.6-1.4 1.5-1.4z" fill="#EC008C"/></svg>`
    },
    "Sydney Thunder": {
      code: "THU",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 2L6 13.2h5.2L9.8 22 18 10.8h-5.2L14.2 2z" fill="#84BD00"/></svg>`
    },
    "Adelaide Strikers": {
      code: "STR",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#009FDF"/><path d="M5.5 13.5c3.5-3.8 8.2-4.6 13-2.5-3.2.5-6.1 1.7-8.8 3.9l4.3.6c-2.6 1.2-5.6 1.5-8.5.7z" fill="#fff"/></svg>`
    },
    "Hobart Hurricanes": {
      code: "HUR",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L4 5.5v6.2c0 5 3.4 9.2 8 10.3 4.6-1.1 8-5.3 8-10.3V5.5L12 2z" fill="#662D91"/><path d="M8.4 9.2c1.4-1.5 4.2-1.8 6-.4 1.4 1.1 1.7 3 .4 4.4-1.1 1.2-3.4 1.5-5 .4l1.3-1.4c.8.5 1.9.3 2.3-.3.5-.6.3-1.5-.4-2-.9-.7-2.4-.5-3.2.4l-1.4-1.1z" fill="#fff"/></svg>`
    },
    "Melbourne Stars": {
      code: "STA",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l2.8 5.9 6.5.9-4.7 4.5 1.1 6.4L12 17l-5.7 3.1 1.1-6.4-4.7-4.5 6.5-.9L12 2.4z" fill="#00A651"/></svg>`
    },
    TBD: {
      code: "TBD",
      svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5L4.5 5.6v5.7c0 4.6 3.2 8.7 7.5 9.8 4.3-1.1 7.5-5.2 7.5-9.8V5.6L12 2.5z" fill="#9AA0A6"/></svg>`
    }
  };

  const BASE_MATCHES = [
    {
      num: 1,
      stage: "league",
      label: "T20 1 of 44",
      startUtc: "2026-12-12T15:20:00Z",
      team1: "Renegades",
      team2: "Perth Scorchers",
      score1: "163/6 (20)",
      score2: "164/6 (17.3)",
      result: "SCO won by 4 wickets (15 balls left)",
      winner: 2
    },
    { num: 2, stage: "league", label: "T20 2 of 44", startUtc: "2026-12-15T08:15:00Z", team1: "Brisbane Heat", team2: "Sydney Sixers" },
    { num: 3, stage: "league", label: "T20 3 of 44", startUtc: "2026-12-16T08:15:00Z", team1: "Sydney Thunder", team2: "Adelaide Strikers" },
    { num: 4, stage: "league", label: "T20 4 of 44", startUtc: "2026-12-17T08:15:00Z", team1: "Hobart Hurricanes", team2: "Brisbane Heat" },
    { num: 5, stage: "league", label: "T20 5 of 44", startUtc: "2026-12-18T08:15:00Z", team1: "Melbourne Stars", team2: "Adelaide Strikers" },
    { num: 6, stage: "league", label: "T20 6 of 44", startUtc: "2026-12-19T08:15:00Z", team1: "Sydney Thunder", team2: "Sydney Sixers" },
    { num: 7, stage: "league", label: "T20 7 of 44", startUtc: "2026-12-20T08:15:00Z", team1: "Perth Scorchers", team2: "Hobart Hurricanes" },
    { num: 8, stage: "league", label: "T20 8 of 44", startUtc: "2026-12-21T08:15:00Z", team1: "Melbourne Stars", team2: "Brisbane Heat" },
    { num: 9, stage: "league", label: "T20 9 of 44", startUtc: "2026-12-22T08:15:00Z", team1: "Sydney Sixers", team2: "Renegades" },
    { num: 10, stage: "league", label: "T20 10 of 44", startUtc: "2026-12-23T08:15:00Z", team1: "Adelaide Strikers", team2: "Sydney Thunder" },
    { num: 11, stage: "league", label: "T20 11 of 44", startUtc: "2026-12-24T08:15:00Z", team1: "Renegades", team2: "Hobart Hurricanes" },
    { num: 12, stage: "league", label: "T20 12 of 44", startUtc: "2026-12-26T07:05:00Z", team1: "Sydney Sixers", team2: "Brisbane Heat" },
    { num: 13, stage: "league", label: "T20 13 of 44", startUtc: "2026-12-26T10:15:00Z", team1: "Perth Scorchers", team2: "Melbourne Stars" },
    { num: 14, stage: "league", label: "T20 14 of 44", startUtc: "2026-12-27T08:15:00Z", team1: "Sydney Thunder", team2: "Renegades" },
    { num: 15, stage: "league", label: "T20 15 of 44", startUtc: "2026-12-28T08:15:00Z", team1: "Brisbane Heat", team2: "Adelaide Strikers" },
    { num: 16, stage: "league", label: "T20 16 of 44", startUtc: "2026-12-29T08:15:00Z", team1: "Hobart Hurricanes", team2: "Melbourne Stars" },
    { num: 17, stage: "league", label: "T20 17 of 44", startUtc: "2026-12-30T08:15:00Z", team1: "Perth Scorchers", team2: "Sydney Thunder" },
    { num: 18, stage: "league", label: "T20 18 of 44", startUtc: "2026-12-31T08:15:00Z", team1: "Adelaide Strikers", team2: "Melbourne Stars" },
    { num: 19, stage: "league", label: "T20 19 of 44", startUtc: "2027-01-01T05:00:00Z", team1: "Renegades", team2: "Sydney Sixers" },
    { num: 20, stage: "league", label: "T20 20 of 44", startUtc: "2027-01-01T08:15:00Z", team1: "Brisbane Heat", team2: "Hobart Hurricanes" },
    { num: 21, stage: "league", label: "T20 21 of 44", startUtc: "2027-01-02T08:15:00Z", team1: "Sydney Thunder", team2: "Perth Scorchers" },
    { num: 22, stage: "league", label: "T20 22 of 44", startUtc: "2027-01-03T08:15:00Z", team1: "Sydney Sixers", team2: "Adelaide Strikers" },
    { num: 23, stage: "league", label: "T20 23 of 44", startUtc: "2027-01-04T07:05:00Z", team1: "Melbourne Stars", team2: "Renegades" },
    { num: 24, stage: "league", label: "T20 24 of 44", startUtc: "2027-01-04T10:15:00Z", team1: "Perth Scorchers", team2: "Brisbane Heat" },
    { num: 25, stage: "league", label: "T20 25 of 44", startUtc: "2027-01-05T08:15:00Z", team1: "Hobart Hurricanes", team2: "Sydney Thunder" },
    { num: 26, stage: "league", label: "T20 26 of 44", startUtc: "2027-01-06T08:15:00Z", team1: "Adelaide Strikers", team2: "Renegades" },
    { num: 27, stage: "league", label: "T20 27 of 44", startUtc: "2027-01-07T08:15:00Z", team1: "Melbourne Stars", team2: "Sydney Sixers" },
    { num: 28, stage: "league", label: "T20 28 of 44", startUtc: "2027-01-08T08:15:00Z", team1: "Brisbane Heat", team2: "Perth Scorchers" },
    { num: 29, stage: "league", label: "T20 29 of 44", startUtc: "2027-01-09T08:15:00Z", team1: "Hobart Hurricanes", team2: "Adelaide Strikers" },
    { num: 30, stage: "league", label: "T20 30 of 44", startUtc: "2027-01-10T03:10:00Z", team1: "Sydney Sixers", team2: "Perth Scorchers" },
    { num: 31, stage: "league", label: "T20 31 of 44", startUtc: "2027-01-10T08:15:00Z", team1: "Renegades", team2: "Brisbane Heat" },
    { num: 32, stage: "league", label: "T20 32 of 44", startUtc: "2027-01-11T08:15:00Z", team1: "Sydney Thunder", team2: "Melbourne Stars" },
    { num: 33, stage: "league", label: "T20 33 of 44", startUtc: "2027-01-12T08:15:00Z", team1: "Adelaide Strikers", team2: "Hobart Hurricanes" },
    { num: 34, stage: "league", label: "T20 34 of 44", startUtc: "2027-01-13T08:15:00Z", team1: "Perth Scorchers", team2: "Renegades" },
    { num: 35, stage: "league", label: "T20 35 of 44", startUtc: "2027-01-14T08:15:00Z", team1: "Melbourne Stars", team2: "Hobart Hurricanes" },
    { num: 36, stage: "league", label: "T20 36 of 44", startUtc: "2027-01-15T08:15:00Z", team1: "Sydney Sixers", team2: "Sydney Thunder" },
    { num: 37, stage: "league", label: "T20 37 of 44", startUtc: "2027-01-16T05:00:00Z", team1: "Adelaide Strikers", team2: "Perth Scorchers" },
    { num: 38, stage: "league", label: "T20 38 of 44", startUtc: "2027-01-16T08:15:00Z", team1: "Renegades", team2: "Melbourne Stars" },
    { num: 39, stage: "league", label: "T20 39 of 44", startUtc: "2027-01-17T02:40:00Z", team1: "Hobart Hurricanes", team2: "Sydney Sixers" },
    { num: 40, stage: "league", label: "T20 40 of 44", startUtc: "2027-01-17T08:15:00Z", team1: "Brisbane Heat", team2: "Sydney Thunder" },
    { num: 41, stage: "Play-off", label: "Play-off · T20 41 of 44", startUtc: "2027-01-19T08:30:00Z", team1: "TBD", team2: "TBD" },
    { num: 42, stage: "Play-off", label: "Play-off · T20 42 of 44", startUtc: "2027-01-20T08:30:00Z", team1: "TBD", team2: "TBD" },
    { num: 43, stage: "Play-off", label: "Play-off · T20 43 of 44", startUtc: "2027-01-23T08:30:00Z", team1: "TBD", team2: "TBD" },
    { num: 44, stage: "Final", label: "Final · T20 44 of 44", startUtc: "2027-01-26T08:30:00Z", team1: "TBD", team2: "TBD" }
  ];

  const matchesState = BASE_MATCHES.map((m) => ({ ...m }));

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripWikitext(value) {
    if (!value) return "";
    return value
      .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, "")
      .replace(/<ref[^/]*\/>/gi, "")
      .replace(/\[\[(?:[^|\]]*\|)?([^\]]+)\]\]/g, "$1")
      .replace(/'''?/g, "")
      .trim();
  }

  function normalizeTeamName(rawName) {
    if (!rawName) return "TBD";
    const cleaned = stripWikitext(rawName).replace(/\(H\)/gi, "").trim();

    if (/renegades/i.test(cleaned)) return "Renegades";
    if (/scorchers/i.test(cleaned)) return "Perth Scorchers";
    if (/heat/i.test(cleaned)) return "Brisbane Heat";
    if (/sixers/i.test(cleaned)) return "Sydney Sixers";
    if (/thunder/i.test(cleaned)) return "Sydney Thunder";
    if (/strikers/i.test(cleaned)) return "Adelaide Strikers";
    if (/hurricanes/i.test(cleaned)) return "Hobart Hurricanes";
    if (/stars/i.test(cleaned)) return "Melbourne Stars";
    return "TBD";
  }

  function formatWikiScore(rawScore) {
    if (!rawScore) return "";
    const clean = rawScore.replace(/\s+overs?/i, "").trim();
    const match = clean.match(/^(\d+)\/(\d+)\s*(\([^)]+\))?$/);
    if (match) {
      const [, wickets, runs, overs] = match;
      return overs ? `${runs}/${wickets} ${overs}` : `${runs}/${wickets}`;
    }
    return clean;
  }

  function getLocalDayKey(ms) {
    const d = new Date(ms);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getDayDiff(targetMs, nowMs) {
    const t = new Date(targetMs);
    const n = new Date(nowMs);
    const utcTarget = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate());
    const utcNow = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.round((utcTarget - utcNow) / 86400000);
  }

  function getMatchStatus(match, nowMs) {
    const startMs = Date.parse(match.startUtc);
    if (match.result) return "completed";
    if (nowMs >= startMs + MATCH_DURATION_MS) return "completed";
    if (nowMs >= startMs) return "live";
    return "upcoming";
  }

  function formatMatchDate(startMs, nowMs, status) {
    if (status === "live") {
      return { text: "LIVE", isLive: true, isToday: false };
    }

    const diffDays = getDayDiff(startMs, nowMs);
    if (diffDays === 0) return { text: "Today", isLive: false, isToday: true };
    if (diffDays === 1) return { text: "Tomorrow", isLive: false, isToday: false };

    const dateObj = new Date(startMs);
    const dayNum = dateObj.getDate();
    const monthShort = dateObj.toLocaleDateString("en-GB", { month: "short" });
    const weekdayShort = dateObj.toLocaleDateString("en-GB", { weekday: "short" });

    if (status === "completed" || (diffDays > 1 && diffDays <= 14)) {
      return { text: `${weekdayShort}, ${dayNum} ${monthShort}`, isLive: false, isToday: false };
    }
    return { text: `${dayNum} ${monthShort}`, isLive: false, isToday: false };
  }

  function formatStartTime(startMs) {
    const timeStr = new Date(startMs).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
    return `Starts at ${timeStr}`;
  }

  function buildMatchCardHtml(match, nowMs, status) {
    const startMs = Date.parse(match.startUtc);
    const dateBadge = formatMatchDate(startMs, nowMs, status);
    const t1Meta = TEAM_META[match.team1] || TEAM_META.TBD;
    const t2Meta = TEAM_META[match.team2] || TEAM_META.TBD;

    const t1Class =
      match.winner === 1 ? "is-winner" : match.winner === 2 ? "is-loser" : "";
    const t2Class =
      match.winner === 2 ? "is-winner" : match.winner === 1 ? "is-loser" : "";

    let bottomText = "";
    let bottomClass = "";
    if (status === "live") {
      bottomText = match.result || "Match in progress";
      bottomClass = "is-live";
    } else if (status === "completed") {
      bottomText = match.result || "Match completed";
      bottomClass = "is-result";
    } else {
      bottomText = formatStartTime(startMs);
    }

    const dateClass = dateBadge.isLive
      ? "is-live"
      : dateBadge.isToday
        ? "is-today"
        : "";

    const dateHtml = dateBadge.isLive
      ? `<span class="live-dot" aria-hidden="true"></span>${dateBadge.text}`
      : escapeHtml(dateBadge.text);

    return `
      <article class="match-card ${status === "live" ? "is-live" : ""} ${status === "completed" ? "is-completed" : ""}">
        <div class="match-meta">
          <span class="match-label">${escapeHtml(match.label)}</span>
          <span class="match-date ${dateClass}">${dateHtml}</span>
        </div>
        <div class="teams-list">
          <div class="team-row ${t1Class}">
            <div class="team-info">
              <span class="team-logo">${t1Meta.svg}</span>
              <span class="team-name">${escapeHtml(match.team1)}</span>
            </div>
            ${match.score1 ? `<span class="team-score">${escapeHtml(match.score1)}</span>` : ""}
          </div>
          <div class="team-row ${t2Class}">
            <div class="team-info">
              <span class="team-logo">${t2Meta.svg}</span>
              <span class="team-name">${escapeHtml(match.team2)}</span>
            </div>
            ${match.score2 ? `<span class="team-score">${escapeHtml(match.score2)}</span>` : ""}
          </div>
        </div>
        <div class="match-status ${bottomClass}">${escapeHtml(bottomText)}</div>
      </article>
    `;
  }

  function renderGridRows(matches, nowMs, statusResolver, includeStageHeaders) {
    let html = "";
    let currentStage = null;
    let i = 0;

    while (i < matches.length) {
      const m = matches[i];
      if (includeStageHeaders && m.stage !== "league" && m.stage !== currentStage) {
        currentStage = m.stage;
        html += `<div class="section-divider">${escapeHtml(m.stage)}</div>`;
      }

      const dayKey = getLocalDayKey(Date.parse(m.startUtc));
      const next = matches[i + 1];
      const sameDayAndStage =
        next &&
        next.stage === m.stage &&
        getLocalDayKey(Date.parse(next.startUtc)) === dayKey;

      const leftCard = buildMatchCardHtml(m, nowMs, statusResolver(m));
      const rightCard = sameDayAndStage
        ? buildMatchCardHtml(next, nowMs, statusResolver(next))
        : `<div class="match-card-empty" aria-hidden="true"></div>`;

      html += `<div class="match-row-grid">${leftCard}${rightCard}</div>`;
      i += sameDayAndStage ? 2 : 1;
    }

    return html;
  }

  function updateTimezoneFooter() {
    const tzEl = document.getElementById("timezone-label");
    if (!tzEl) return;
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZoneName: "long"
      }).formatToParts(new Date());
      const tzPart = parts.find((p) => p.type === "timeZoneName");
      if (tzPart && tzPart.value) {
        tzEl.textContent = `All times are in ${tzPart.value}`;
      }
    } catch (_) {
      tzEl.textContent = "All times are in local time";
    }
  }

  function renderSchedule(nowMs = Date.now()) {
    const featuredSlot = document.getElementById("featured-match-slot");
    const tableBody = document.getElementById("matches-table-body");
    if (!featuredSlot || !tableBody) return;

    const active = [];
    const completed = [];

    for (const m of matchesState) {
      const st = getMatchStatus(m, nowMs);
      if (st === "completed") {
        completed.push({ match: m, status: st });
      } else {
        active.push({ match: m, status: st });
      }
    }

    let featuredItem;
    let remainingActive;
    let remainingCompleted;

    if (active.length > 0) {
      featuredItem = active[0];
      remainingActive = active.slice(1);
      remainingCompleted = completed;
    } else {
      const finalItem = completed[completed.length - 1];
      featuredItem = finalItem;
      remainingActive = [];
      remainingCompleted = completed.slice(0, -1);
    }

    featuredSlot.innerHTML = buildMatchCardHtml(
      featuredItem.match,
      nowMs,
      featuredItem.status
    );

    let bodyHtml = "";
    if (remainingActive.length > 0) {
      bodyHtml += renderGridRows(
        remainingActive.map((item) => item.match),
        nowMs,
        (m) => getMatchStatus(m, nowMs),
        true
      );
    }

    if (remainingCompleted.length > 0) {
      bodyHtml += `<div class="section-divider completed-divider">Completed</div>`;
      bodyHtml += renderGridRows(
        remainingCompleted.map((item) => item.match),
        nowMs,
        () => "completed",
        false
      );
    }

    tableBody.innerHTML = bodyHtml;
    updateTimezoneFooter();
  }

  function extractTemplateParam(block, key) {
    const regex = new RegExp(`^[ \\t]*\\|[ \\t]*${key}[ \\t]*=[ \\t]*([^\\r\\n]*)`, "im");
    const m = block.match(regex);
    if (!m) return "";
    const val = m[1].trim();
    return val.startsWith("|") ? "" : val;
  }

  function isValidScore(val) {
    return Boolean(val) && /\d/.test(val) && !/[|=]|https?:\/\//i.test(val);
  }

  function isValidResult(val) {
    return (
      Boolean(val) &&
      !/[|=]|https?:\/\/|scorecard/i.test(val) &&
      /(won|tie|tied|no result|abandoned|draw|awarded|cancelled)/i.test(val)
    );
  }

  function syncFromWikipediaWikitext(wikitext) {
    const blocks = wikitext.split(/\{\{Single-innings cricket match/i).slice(1);
    if (!blocks.length) return false;

    let changed = false;
    blocks.forEach((rawBlock, idx) => {
      const block = rawBlock.split(/\r?\n\}\}/)[0];
      const matchObj = matchesState[idx];
      if (!matchObj) return;

      const t1 = normalizeTeamName(extractTemplateParam(block, "team1"));
      const t2 = normalizeTeamName(extractTemplateParam(block, "team2"));
      const s1 = formatWikiScore(stripWikitext(extractTemplateParam(block, "score1")));
      const s2 = formatWikiScore(stripWikitext(extractTemplateParam(block, "score2")));
      const res = stripWikitext(extractTemplateParam(block, "result"));

      if (t1 !== "TBD" && matchObj.team1 !== t1) {
        matchObj.team1 = t1;
        changed = true;
      }
      if (t2 !== "TBD" && matchObj.team2 !== t2) {
        matchObj.team2 = t2;
        changed = true;
      }
      if (isValidScore(s1) && matchObj.score1 !== s1) {
        matchObj.score1 = s1;
        changed = true;
      }
      if (isValidScore(s2) && matchObj.score2 !== s2) {
        matchObj.score2 = s2;
        changed = true;
      }
      if (isValidResult(res)) {
        const lowerRes = res.toLowerCase();
        const t1Short = matchObj.team1.toLowerCase();
        const t2Short = matchObj.team2.toLowerCase();
        const nextWinner = lowerRes.includes(t1Short)
          ? 1
          : lowerRes.includes(t2Short)
            ? 2
            : matchObj.winner;

        if (!matchObj.result || matchObj.num !== 1) {
          if (matchObj.result !== res) {
            matchObj.result = res;
            changed = true;
          }
        }
        if (nextWinner && matchObj.winner !== nextWinner) {
          matchObj.winner = nextWinner;
          changed = true;
        }
      }
    });

    return changed;
  }

  async function fetchLiveScheduleUpdates() {
    try {
      const resp = await fetch(WIKI_API_URL, { cache: "no-store" });
      if (!resp.ok) return;
      const data = await resp.json();
      const wikitext = data?.parse?.wikitext?.["*"];
      if (!wikitext) return;

      const updated = syncFromWikipediaWikitext(wikitext);
      const labelEl = document.getElementById("last-updated-label");
      if (labelEl) {
        const t = new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        });
        labelEl.textContent = `Updated ${t}`;
      }
      if (updated) {
        renderSchedule();
      }
    } catch (_) {
      // Fail silently offline or if CORS/network is unavailable.
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSchedule();
    fetchLiveScheduleUpdates();

    setInterval(() => {
      renderSchedule();
    }, CLOCK_TICK_MS);

    setInterval(() => {
      fetchLiveScheduleUpdates();
    }, WIKI_SYNC_MS);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        renderSchedule();
      }
    });
  });
})();
