module.exports = {
  proxy: {
    target: "http://localhost:8081", // Project's PURSAE_ADDR port
    proxyRes: [
      // Pursae serves theme assets as "immutable, 1 year". Strip that in dev so reloads fetch fresh files.
      (proxyRes) => {
        proxyRes.headers["cache-control"] = "no-store";
      },
    ],
  },
  files: ["templates/**/*.html", "assets/dist/*"],
  port: 3000,
  ui: false,
  open: false,
  notify: false,
  ghostMode: false,
  reloadDebounce: 200,
  reloadDelay: 1500,
};
