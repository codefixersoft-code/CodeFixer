// localStorage conserva información SOLO en el navegador; no es una base de datos.
const KEY = 'codefixer_ga7_demo_v1';
export function readData() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch { return {}; } // Si hay datos dañados, empezamos con un objeto vacío.
}
export function saveData(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
  catch { return false; }
}
