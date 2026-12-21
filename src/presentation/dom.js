/**
 * Utilidades de DOM da camada de apresentação.
 */

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

export function scrollToTop() {
  window.scrollTo(0, 0);
}

let toastTimeout = null;

/** Mensagem passageira no rodapé (elemento #toast do shell). */
export function showToast(message) {
  const element = document.getElementById("toast");
  element.textContent = message;
  element.classList.add("mostra");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => element.classList.remove("mostra"), 3200);
}

/** Liga um clique a todos os elementos que casam com o seletor. */
export function onClickAll(root, selector, handler) {
  root.querySelectorAll(selector).forEach((element) => {
    element.addEventListener("click", () => handler(element));
  });
}
