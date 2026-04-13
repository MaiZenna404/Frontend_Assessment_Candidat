import "./src/exercice_TS/test";

import "./src/styles/tailwind.css";

const app = document.getElementById("app");

if (app) {
  app.innerHTML = `
    <p class="text-2xl font-bold text-red-500">
      Test
    </p>
  `;
}
