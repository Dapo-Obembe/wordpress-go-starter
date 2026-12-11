/*
 * Scroll reveal: one shared IntersectionObserver, no scroll listeners,
 * each element is unobserved after it reveals.
 *
 * For content injected later outside of HTMX, call observeReveal(container).
 */

const SELECTOR =
  ".reveal,.reveal-up,.reveal-down,.reveal-left,.reveal-right,.reveal-fade,.reveal-zoom,.reveal-stagger";
const SHOWN = "is-visible";

let io = null;
let started = false;

const getObserver = () => {
  if (!("IntersectionObserver" in window)) return null;
  if (io) return io;

  io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add(SHOWN);
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  return io;
};

export const observeReveal = (root = document) => {
  const targets = [...root.querySelectorAll(SELECTOR)];
  if (root.nodeType === 1 && root.matches(SELECTOR)) targets.push(root);

  const observer = getObserver();

  targets.forEach((element) => {
    if (element.classList.contains(SHOWN)) return;
    if (observer) observer.observe(element);
    else element.classList.add(SHOWN);
  });
};

export const revealAnimation = () => {
  if (started) return;
  started = true;

  observeReveal();

  document.addEventListener("htmx:load", (event) =>
    observeReveal(event.target),
  );
};
