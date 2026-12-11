export const registerThemeStore = (Alpine) => {
  Alpine.store("theme", {
    isDark: false,

    init() {
      let savedTheme;

      try {
        savedTheme = localStorage.getItem("theme-mode");
      } catch {
        savedTheme = null;
      }

      this.isDark =
        savedTheme === "dark" ||
        (savedTheme === null &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      this.apply();
    },

    toggle() {
      this.isDark = !this.isDark;
      this.apply();

      try {
        localStorage.setItem("theme-mode", this.isDark ? "dark" : "light");
      } catch {
        // Keep the current page toggle working when storage is unavailable.
      }
    },

    apply() {
      document.documentElement.classList.toggle("dark", this.isDark);
    },
  });
};
