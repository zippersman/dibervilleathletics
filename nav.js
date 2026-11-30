/* Shared top bar: Home link, Teams dropdown (all pages), Sections dropdown (team pages only) */
(function(){
  var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var TEAM_PAGES = {"girls-varsity.html":"Girls Varsity","girls-jv.html":"Girls JV","boys-varsity.html":"Boys Varsity","boys-jv.html":"Boys JV","soccer-girls-varsity.html":"Girls Varsity","soccer-girls-jv.html":"Girls JV","soccer-boys-varsity.html":"Boys Varsity","soccer-boys-jv.html":"Boys JV"};
  var isTeam = Object.prototype.hasOwnProperty.call(TEAM_PAGES, file);

  var P = {
    home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/>',
    soccer:'<circle cx="12" cy="12" r="9"/><path d="M12 8l3.5 2.5-1.3 4H9.8l-1.3-4zM12 8V3M15.5 10.5l5-1.5M14.2 14.5l3 4M9.8 14.5l-3 4M8.5 10.5l-5-1.5"/>',
    overview:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    schedule:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    players:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.4c2.2.7 3.5 2.6 3.5 5.6"/>',
    leaders:'<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 14v4M8 21h8M10 18h4"/>',
    profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    bars:'<path d="M5 20v-9M12 20V4M19 20v-6"/>',
    dots:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
    box:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h6"/>'
  };
  var ic = function(k){ return '<svg class="nv-i" viewBox="0 0 24 24" aria-hidden="true">' + P[k] + '</svg>'; };

  var SPORTS = [
    {name:"Basketball", icon:"ball",   hub:"basketball.html", teams:[["Girls Varsity","girls-varsity.html"],["Girls JV","girls-jv.html"],["Boys Varsity","boys-varsity.html"],["Boys JV","boys-jv.html"]]},
    {name:"Soccer",     icon:"soccer", hub:"soccer.html",     teams:[["Girls Varsity","soccer-girls-varsity.html"],["Girls JV","soccer-girls-jv.html"],["Boys Varsity","soccer-boys-varsity.html"],["Boys JV","soccer-boys-jv.html"]]}
  ];
  var TABS = [["overview","Overview","overview"],["schedule","Schedule","schedule"],["players","Players","players"],["leaders","Leaders","leaders"],["profile","Profile","profile"],["box","Box score","box"]];

  function tabNow(){
    var h = location.hash.slice(1) || "overview";
    if (!TABS.some(function(t){ return t[0] === h; }) && /^p[A-Za-z0-9_-]+$/.test(h)) return "profile";
    if (/^g\d+$/.test(h)) return "box";
    return TABS.some(function(t){ return t[0] === h; }) ? h : "overview";
  }

  /* ---- Teams dropdown ---- */
  var teamLabel = isTeam ? TEAM_PAGES[file] : file === "basketball.html" ? "Basketball" : file === "soccer.html" ? "Soccer" : "Teams";
  var teamIcon = (file === "soccer.html" || file.indexOf("soccer-") === 0) ? "soccer" : "ball";
  var tm = '<a class="nv-item' + (file === "index.html" ? " on" : "") + '" role="menuitem" href="index.html">' + ic("home") + 'All sports</a>';
  SPORTS.forEach(function(s){
    tm += '<div class="nv-sep"></div><a class="nv-h" role="menuitem" href="' + s.hub + '">' + s.name + '</a>';
    s.teams.forEach(function(t){
      if (t[1]) tm += '<a class="nv-item' + (file === t[1] ? " on" : "") + '" role="menuitem" href="' + t[1] + '"' + (file === t[1] ? ' aria-current="page"' : "") + '>' + ic(s.icon) + t[0] + '</a>';
      else tm += '<span class="nv-item off" role="menuitem" aria-disabled="true">' + ic(s.icon) + t[0] + '<span class="nv-soon">Soon</span></span>';
    });
  });
  var teamsDD = '<div class="nv-dd" id="nv-teams"><button type="button" class="nv-btn" aria-haspopup="true" aria-expanded="false">' + ic(teamIcon) + '<span>' + teamLabel + '</span></button><div class="nv-menu" role="menu">' + tm + '</div></div>';

  /* ---- Sections dropdown (team pages only) ---- */
  var secDD = "";
  if (isTeam){
    secDD = '<div class="nv-dd" id="nv-sections"><button type="button" class="nv-btn" aria-haspopup="true" aria-expanded="false"><span id="nv-seclabel"></span></button><div class="nv-menu" role="menu">' +
      TABS.map(function(t){ return '<a class="nv-item" role="menuitem" data-tab="' + t[0] + '" href="#' + t[0] + '">' + ic(t[2]) + t[1] + '</a>'; }).join("") + '</div></div>';
  }

  /* ---- More dropdown: group the site sections into one clearly labeled menu ---- */
  var MORE = [
    ["Stats Center","stats-center.html","leaders"],
    ["Advanced Analytics","advanced-analytics.html","overview"],
    ["Game Center","game-center.html","schedule"],
    ["Records & History","records-history.html","leaders"],
    ["Player Awards","player-awards.html","leaders"],
    ["Season Milestones","milestones.html","leaders"],
    ["Athlete Directory","athlete-profiles.html","players"],
    ["Athlete Careers","athlete-careers.html","profile"]
  ];
  var moreItems = MORE.map(function(x){
    var on = file === x[1];
    return '<a class="nv-item' + (on ? ' on' : '') + '" role="menuitem" href="' + x[1] + '"' + (on ? ' aria-current="page"' : '') + '>' + ic(x[2]) + x[0] + '</a>';
  }).join("");
  var moreDD = '<div class="nv-dd" id="nv-more"><button type="button" class="nv-btn" aria-haspopup="true" aria-expanded="false">' + ic("overview") + '<span>More</span></button><div class="nv-menu" role="menu" aria-label="More site sections">' + moreItems + '</div></div>';
  var bar = document.createElement("div");
  bar.className = "nv";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "Site menu");
  bar.innerHTML = '<div class="nv-in"><a class="nv-link" href="index.html" aria-label="Home">' + ic("home") + '<span>Home</span></a>' + teamsDD + secDD + moreDD + '</div>';
  document.body.insertBefore(bar, document.body.firstChild);


  /* ---- App-style mobile chrome (phones): bottom tab bar, bottom sheets, section chips ---- */
  var TEAMFILES = ["basketball.html","soccer.html"].concat(Object.keys(TEAM_PAGES), ["boys-freshman.html"]);
  var STATSFILES = ["stats-center.html","advanced-analytics.html"];
  var cur = file === "index.html" ? "home" : file === "game-center.html" ? "scores" : TEAMFILES.indexOf(file) > -1 ? "teams" : STATSFILES.indexOf(file) > -1 ? "stats" : "more";
  var TB = [["home","Home","home","index.html"],["scores","Scores","bolt","game-center.html"],["teams","Teams","ball",null],["stats","Stats","bars","stats-center.html"]];
  var tb = document.createElement("nav");
  tb.className = "tb";
  tb.setAttribute("aria-label", "App tabs");
  var pill = TB.map(function(t){
    var on = cur === t[0], c = "tb-t" + (on ? " on" : "");
    var inner = ic(t[2]);
    return t[3] ? '<a class="' + c + '" href="' + t[3] + '" aria-label="' + t[1] + '"' + (on ? ' aria-current="page"' : '') + '>' + inner + '</a>'
                : '<button type="button" class="' + c + '" data-sheet="' + t[0] + '" aria-label="' + t[1] + '" aria-haspopup="dialog" aria-expanded="false">' + inner + '</button>';
  }).join("");
  var srchOn = file === "athlete-profiles.html";
  tb.innerHTML = '<div class="tb-pill">' + pill + '</div><a class="tb-round' + (srchOn ? ' on' : '') + '" href="athlete-profiles.html" aria-label="Search athletes">' + ic("search") + '</a>';
  document.body.appendChild(tb);

  /* top app header: menu button + sport tabs */
  var BBALL = ["basketball.html","boys-freshman.html","girls-varsity.html","girls-jv.html","boys-varsity.html","boys-jv.html"];
  var sportNow = file === "index.html" ? "all" : BBALL.indexOf(file) > -1 ? "basketball" : (file === "soccer.html" || file.indexOf("soccer-") === 0) ? "soccer" : "";
  var tp = document.createElement("header");
  tp.className = "tp";
  tp.innerHTML = '<button type="button" class="tp-menu" data-sheet="more" aria-label="Menu" aria-haspopup="dialog" aria-expanded="false">' + ic("menu") + '</button>' +
    '<nav class="tp-tabs" aria-label="Sports">' + [["all","All","index.html"],["basketball","Basketball","basketball.html"],["soccer","Soccer","soccer.html"]].map(function(x){
      return '<a href="' + x[2] + '"' + (sportNow === x[0] ? ' class="on" aria-current="page"' : '') + '>' + x[1] + '</a>';
    }).join("") + '</nav>';
  document.body.insertBefore(tp, document.body.firstChild);

  var sheet = document.createElement("div");
  sheet.className = "tb-sheet";
  sheet.hidden = true;
  sheet.innerHTML = '<div class="tb-back" data-close="1"></div><div class="tb-panel" role="dialog" aria-modal="true" aria-label="Menu"><div class="tb-grab"></div><div class="tb-title"></div><div class="tb-body"></div></div>';
  document.body.appendChild(sheet);
  var sheetOpener = null;
  function openSheet(kind, btn){
    sheetOpener = btn;
    sheet.querySelector(".tb-title").textContent = kind === "teams" ? "Teams" : "More";
    sheet.querySelector(".tb-body").innerHTML = kind === "teams" ? tm : moreItems;
    sheet.hidden = false;
    requestAnimationFrame(function(){ sheet.classList.add("open"); });
    document.documentElement.classList.add("tb-lock");
    btn.setAttribute("aria-expanded", "true");
    var first = sheet.querySelector("a"); if (first) first.focus({preventScroll:true});
  }
  function closeSheet(){
    if (sheet.hidden) return;
    sheet.classList.remove("open");
    document.documentElement.classList.remove("tb-lock");
    if (sheetOpener){ sheetOpener.setAttribute("aria-expanded", "false"); sheetOpener.focus({preventScroll:true}); }
    setTimeout(function(){ if (!sheet.classList.contains("open")) sheet.hidden = true; }, 220);
  }
  [tb, tp].forEach(function(el){ el.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest("[data-sheet]");
    if (b) openSheet(b.getAttribute("data-sheet"), b);
  }); });
  sheet.addEventListener("click", function(e){
    if (e.target.closest("[data-close]") || e.target.closest("a")) closeSheet();
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeSheet(); });

  var chips = null;
  if (isTeam){
    chips = document.createElement("div");
    chips.className = "tb-chips";
    chips.setAttribute("role", "navigation");
    chips.setAttribute("aria-label", "Team sections");
    chips.innerHTML = '<div class="tb-chips-in">' + TABS.map(function(t){ return '<a data-tab="' + t[0] + '" href="#' + t[0] + '">' + t[1] + '</a>'; }).join("") + '</div>';
    document.body.insertBefore(chips, tp.nextSibling);
    chips.addEventListener("click", function(){ window.scrollTo(0, 0); });
  }
  document.body.classList.add("has-tb");
  if (!document.querySelector('link[href="app-mobile.css"]')){
    var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "app-mobile.css";
    document.head.appendChild(lk);
  }

  function syncSections(){
    if (!isTeam) return;
    var cur = tabNow(), t = TABS.filter(function(x){ return x[0] === cur; })[0];
    var btn = bar.querySelector("#nv-sections .nv-btn");
    btn.innerHTML = ic(t[2]) + '<span id="nv-seclabel">' + t[1] + '</span>';
    if (chips) chips.querySelectorAll("a").forEach(function(a){
      var on = a.getAttribute("data-tab") === cur;
      a.classList.toggle("on", on);
      if (on){ a.setAttribute("aria-current", "true"); a.scrollIntoView({inline:"center", block:"nearest"}); } else a.removeAttribute("aria-current");
    });
    bar.querySelectorAll("#nv-sections .nv-item").forEach(function(a){
      var on = a.getAttribute("data-tab") === cur;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  syncSections();
  addEventListener("hashchange", syncSections);

  /* ---- open / close ---- */
  function closeAll(except){
    bar.querySelectorAll(".nv-dd.open").forEach(function(d){
      if (d !== except){ d.classList.remove("open"); d.firstElementChild.setAttribute("aria-expanded", "false"); }
    });
  }
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest(".nv-btn");
    var dd = b && b.parentNode;
    if (b && bar.contains(b)){
      var open = dd.classList.toggle("open");
      b.setAttribute("aria-expanded", open ? "true" : "false");
      closeAll(dd);
    } else {
      closeAll(null);
      var sec = e.target.closest && e.target.closest("#nv-sections .nv-item");
      if (sec) window.scrollTo(0, 0);
    }
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape"){
      var o = bar.querySelector(".nv-dd.open");
      if (o){ closeAll(null); o.firstElementChild.focus(); }
    }
  });
})();
