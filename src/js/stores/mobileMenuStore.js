/**
 * Mobile nav JS
 */

export const registerMobileMenuStore = (Alpine) => {
  Alpine.data("mobileMenu", () => ({
    open: false,
    get buttonClass() {
      return this.open ? "menu-toggle--open" : "";
    },
    toggle() {
      this.open = !this.open;
    },
    close() {
      this.open = false;
    },
  }));
};
