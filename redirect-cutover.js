(function () {
  "use strict";
  // 2026-12-01 00:00:00 GMT+7 (Vietnam Time)
  var CUTOVER_AT_MS = 1796058000000;
  var TARGET_ORIGIN = "https://xiaozhi98.pages.dev";

  if (Date.now() < CUTOVER_AT_MS) return;

  var search = window.location.search || "";
  if (/[?&](?:stay|no_redirect)=1(?:&|$)/i.test(search)) return;

  var rawPath = window.location.pathname || "/";
  if (/\/admin\.html$/i.test(rawPath)) return;

  var relPath = rawPath.replace(/^\/chuhieushop(?=\/|$)/i, "") || "/";
  if (/^\/index\.html$/i.test(relPath)) {
    relPath = "/";
  } else {
    relPath = relPath.replace(/\/index\.html$/i, "/");
  }
  if (relPath.charAt(0) !== "/") {
    relPath = "/" + relPath;
  }

  window.location.replace(TARGET_ORIGIN + relPath + search + (window.location.hash || ""));
})();
