let timer;

export function toast(message) {
  const node = document.querySelector("#live");
  node.textContent = message;
  node.classList.add("is-visible");
  clearTimeout(timer);
  timer = setTimeout(() => node.classList.remove("is-visible"), 2600);
}
