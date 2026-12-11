import "../css/app.css";
import Alpine from "@alpinejs/csp";

import { registerMobileMenuStore } from "./stores/mobileMenuStore.js";
import { registerThemeStore } from "./stores/themeStore.js";

const htmx = window.htmx;

registerMobileMenuStore(Alpine);
registerThemeStore(Alpine);

Alpine.store("ui", { loading: false });
Alpine.data("siteRoot", () => ({}));

let loaderTimeout;

window.addEventListener("show-loader", () => {
  window.clearTimeout(loaderTimeout);
  Alpine.store("ui").loading = true;
});

window.addEventListener("hide-loader", () => {
  window.clearTimeout(loaderTimeout);
  loaderTimeout = window.setTimeout(() => {
    Alpine.store("ui").loading = false;
  }, 500);
});

const appScriptUrl = document.currentScript?.src;
let revealImport;

const hasRevealClass = (root) => {
  const isRevealClass = (element) =>
    [...element.classList].some(
      (className) => className === "reveal" || className.startsWith("reveal-"),
    );

  return (
    (root.nodeType === 1 && isRevealClass(root)) ||
    [...root.querySelectorAll("[class]")].some(isRevealClass)
  );
};

const loadRevealIfNeeded = (root) => {
  if (revealImport || !appScriptUrl || !hasRevealClass(root)) return;
  const revealUrl = new URL("reveal.js", appScriptUrl);
  revealImport = import(/* @vite-ignore */ revealUrl).then(
    ({ revealAnimation }) => revealAnimation(),
  );
};

window.htmx = htmx;
window.Alpine = Alpine;
// Alpine.start();

document.addEventListener("DOMContentLoaded", () => {
  loadRevealIfNeeded(document);

  // Must be last to start Alpine after all components are initialized
  Alpine.start();
});

htmx.config.includeIndicatorStyles = false; // htmx injects a <style>; put indicator CSS in app.css
htmx.config.globalViewTransitions = true;
htmx.config.allowEval = false; // keeps htmx CSP-friendly

document.addEventListener("htmx:beforeRequest", () => {
  window.dispatchEvent(new CustomEvent("show-loader"));
});

document.addEventListener("htmx:afterSettle", () => {
  window.dispatchEvent(new CustomEvent("hide-loader"));
});

// Page transition with indicator
document.addEventListener("click", (event) => {
  const link =
    event.target instanceof Element ? event.target.closest("a") : null;

  if (
    !link ||
    !link.href ||
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    link.hasAttribute("download")
  ) {
    return;
  }

  if (link.target && link.target !== "_self") return;

  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin) return;
  if (
    destination.pathname === window.location.pathname &&
    destination.search === window.location.search &&
    destination.hash
  ) {
    return;
  }

  window.dispatchEvent(new CustomEvent("show-loader"));
});

// BFCache handling
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    window.dispatchEvent(new CustomEvent("hide-loader"));
  }
});

document.addEventListener("htmx:load", (event) => {
  loadRevealIfNeeded(event.target);
});
