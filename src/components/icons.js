const icon = (path) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`;

export const icons = {
  search: icon('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>'),
  bag: icon('<path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'),
  heart: icon('<path d="M12 20S4 15 4 9.200C4 6.500 6 5 8 5s3.200 1.200 4 2.500C12.800 6.200 14 5 16 5s4 1.500 4 4.200C20 15 12 20 12 20Z"/>'),
  menu: icon('<path d="M3 8h18M3 16h18"/>'),
  close: icon('<path d="m5 5 14 14M19 5 5 19"/>'),
  arrow: icon('<path d="M4 12h16m-6-6 6 6-6 6"/>'),
};
