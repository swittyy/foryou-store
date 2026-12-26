export function createDialog(className, label) {
  const dialog = document.createElement("dialog");
  dialog.className = className;
  dialog.setAttribute("aria-label", label);
  document.body.append(dialog);

  dialog.addEventListener("click", (event) => {
    // A click on the dialog element itself is a click on the backdrop.
    if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
    else if (event.target.closest('a[href^="#/"]')) dialog.close();
  });
  return dialog;
}
