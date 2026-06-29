import { db } from "./firebase.js";

import {
  collection,
  onSnapshot,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const contenedor = document.getElementById("listaCitas");

onSnapshot(collection(db, "citas"), (snapshot) => {

  contenedor.innerHTML = "";

  if (snapshot.empty) {
    contenedor.innerHTML = "<p>No hay citas aún.</p>";
    return;
  }

  snapshot.forEach((documento) => {

    const cita = documento.data();

    const div = document.createElement("div");
    div.classList.add("cita");

    div.innerHTML = `
      <h3>${cita.nombre}</h3>
      <p>📞 ${cita.telefono}</p>
      <p>💈 ${cita.servicio}</p>
      <p>👤 ${cita.barbero}</p>
      <p>📅 ${cita.fecha} - ${cita.hora}</p>
      <p>📝 ${cita.notas}</p>
      <button class="eliminar" data-id="${documento.id}">
        Eliminar
      </button>
    `;

    contenedor.appendChild(div);

  });

});

contenedor.addEventListener("click", async (e) => {

  if (!e.target.classList.contains("eliminar")) return;

  const id = e.target.dataset.id;

  if (confirm("¿Eliminar esta cita?")) {
    await deleteDoc(doc(db, "citas", id));
  }

});