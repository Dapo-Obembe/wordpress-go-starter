Alpine.data("mobileMenu", () => ({
  open: false,
  get closed() {
    return !this.open;
  },
  get buttonClass() {
    return this.open ? "menu-toggle--open" : "";
  },
  get navClass() {
    return this.open ? "mobile-nav--open" : "";
  },
  toggle() {
    this.open = !this.open;
  },
  close() {
    this.open = false;
  },
}));
