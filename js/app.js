import { init } from "./router.js";

// Start the app once the page is ready
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("app");
  init(root);
});
