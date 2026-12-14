import { getToken } from "./state.js";
import { renderLogin, renderNotFound, renderProfile } from "./views.js";

// Container that views render into
let root = null;

// Pick a view from the URL hash
function route() {
  const hash = window.location.hash;

  if (hash === "" || hash === "#") {
    renderLogin(root);
    return;
  }

  if (hash === "#profile") {
    // Send logged out users back to login
    if (!getToken()) {
      window.location.hash = "";
      return;
    }
    renderProfile(root);
    return;
  }

  renderNotFound(root);
}

// Start listening for hash changes
export function init(rootEl) {
  root = rootEl;
  window.addEventListener("hashchange", route);
  route();
}
