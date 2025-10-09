function crearTarea(texto = null, realizada = false) {
  const input = document.getElementById("tareaInput");
  const tareaTexto = texto || input.value.trim();

  if (tareaTexto === "") {
    alert("Por favor, escribe una tarea.");
    return;
  }

  if (realizada) {
    marcarTareaDirecta(tareaTexto); 
  } else {
    const li = listarTarea(tareaTexto);
    document.getElementById("pendientes").appendChild(li);
  }

  if (!texto) input.value = "";

  guardarEnLocalStorage();
}

function listarTarea(tareaTexto) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  const span = document.createElement("span");
  span.textContent = tareaTexto;

  const botones = document.createElement("div");

  const btnEditar = document.createElement("button");
  btnEditar.textContent = "✎";
  btnEditar.className = "btn btn-sm btn-pastel-amarillo me-2";
  btnEditar.onclick = () => { editarTarea(span); guardarEnLocalStorage(); };

  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "✔";
  btnCompletar.className = "btn btn-sm btn-pastel-verde me-2";
  btnCompletar.onclick = () => { marcarTarea(li, span.textContent); guardarEnLocalStorage(); };

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "✖";
  btnEliminar.className = "btn btn-sm btn-pastel-rojo";
  btnEliminar.onclick = () => { eliminarTarea(li); guardarEnLocalStorage(); };

  botones.appendChild(btnEditar);
  botones.appendChild(btnCompletar);
  botones.appendChild(btnEliminar);

  li.appendChild(span);
  li.appendChild(botones);

  return li;
}

function editarTarea(span) {
  const nuevoTexto = prompt("Editar tarea:", span.textContent);
  if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
    span.textContent = nuevoTexto.trim();
  }
}

function marcarTarea(li, texto) {
  li.remove(); 
  marcarTareaDirecta(texto);
  guardarEnLocalStorage();
}

function marcarTareaDirecta(texto) {
  const liRealizada = document.createElement("li");
  liRealizada.className = "list-group-item d-flex justify-content-between align-items-center list-group-item-success";
  liRealizada.textContent = texto;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "✖";
  btnEliminar.className = "btn btn-sm btn-danger";
  btnEliminar.onclick = () => { eliminarTarea(liRealizada); guardarEnLocalStorage(); };

  liRealizada.appendChild(btnEliminar);

  document.getElementById("realizadas").appendChild(liRealizada);
}

function eliminarTarea(li) {
  li.remove();
}

// ---- LOCAL STORAGE ----
function guardarEnLocalStorage() {
  const pendientes = [...document.querySelectorAll("#pendientes li span")].map(span => span.textContent);
  const realizadas = [...document.querySelectorAll("#realizadas li")].map(li => li.firstChild.textContent);

  localStorage.setItem("pendientes", JSON.stringify(pendientes));
  localStorage.setItem("realizadas", JSON.stringify(realizadas));
}

window.onload = function() {
  const pendientes = JSON.parse(localStorage.getItem("pendientes")) || [];
  const realizadas = JSON.parse(localStorage.getItem("realizadas")) || [];



  // -------------------------------
// Función para crear una nueva tarea
// -------------------------------
async function crearTarea(texto = null, realizada = false) {
  const input = document.getElementById("tareaInput");
  const tareaTexto = texto || input.value.trim();

  if (tareaTexto === "") {
    alert("Por favor, escribe una tarea.");
    return;
  }

  if (navigator.onLine) {
    // Si hay conexión → Guardar en la BD
    try {
      const res = await fetch("http://localhost/api/tareas.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto: tareaTexto, realizada })
      });
      const data = await res.json();
      if (!data.success) throw new Error("No se pudo guardar en BD");
    } catch (error) {
      console.warn("Error al guardar en BD, usando localStorage", error);
      guardarLocal(tareaTexto, realizada);
    }
  } else {
    // Si no hay conexión → guardar en localStorage
    guardarLocal(tareaTexto, realizada);
  }

  // Mostrar en pantalla
  if (realizada) {
    marcarTareaDirecta(tareaTexto);
  } else {
    const li = listarTarea(tareaTexto);
    document.getElementById("pendientes").appendChild(li);
  }

  if (!texto) input.value = "";
  guardarEnLocalStorage();
}

// -------------------------------
// Crear elemento visual de tarea
// -------------------------------
function listarTarea(tareaTexto) {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  const span = document.createElement("span");
  span.textContent = tareaTexto;

  const botones = document.createElement("div");

  const btnEditar = document.createElement("button");
  btnEditar.textContent = "✎";
  btnEditar.className = "btn btn-sm btn-warning me-2";
  btnEditar.onclick = () => { editarTarea(span); guardarEnLocalStorage(); };

  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "✔";
  btnCompletar.className = "btn btn-sm btn-success me-2";
  btnCompletar.onclick = () => { marcarTarea(li, span.textContent); guardarEnLocalStorage(); };

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "✖";
  btnEliminar.className = "btn btn-sm btn-danger";
  btnEliminar.onclick = () => { eliminarTarea(li, span.textContent); guardarEnLocalStorage(); };

  botones.appendChild(btnEditar);
  botones.appendChild(btnCompletar);
  botones.appendChild(btnEliminar);

  li.appendChild(span);
  li.appendChild(botones);

  return li;
}

// -------------------------------
// Editar tarea
// -------------------------------
function editarTarea(span) {
  const nuevoTexto = prompt("Editar tarea:", span.textContent);
  if (nuevoTexto && nuevoTexto.trim() !== "") {
    span.textContent = nuevoTexto.trim();
  }
}

// -------------------------------
// Marcar tarea como realizada
// -------------------------------
function marcarTarea(li, texto) {
  li.remove();
  marcarTareaDirecta(texto);
  guardarEnLocalStorage();
}

function marcarTareaDirecta(texto) {
  const liRealizada = document.createElement("li");
  liRealizada.className = "list-group-item d-flex justify-content-between align-items-center list-group-item-success";
  liRealizada.textContent = texto;

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "✖";
  btnEliminar.className = "btn btn-sm btn-danger";
  btnEliminar.onclick = () => { eliminarTarea(liRealizada, texto); guardarEnLocalStorage(); };

  liRealizada.appendChild(btnEliminar);
  document.getElementById("realizadas").appendChild(liRealizada);
}

// -------------------------------
// Eliminar tarea
// -------------------------------
async function eliminarTarea(li, texto) {
  li.remove();

  if (navigator.onLine) {
    try {
      await fetch(`http://localhost/api/tareas.php?texto=${encodeURIComponent(texto)}`, {
        method: "DELETE"
      });
    } catch (e) {
      console.warn("No se pudo eliminar de la BD, pendiente sincronización");
    }
  }
}

// -------------------------------
// Guardar respaldo local
// -------------------------------
function guardarEnLocalStorage() {
  const pendientes = [...document.querySelectorAll("#pendientes li span")].map(span => span.textContent);
  const realizadas = [...document.querySelectorAll("#realizadas li")].map(li => li.firstChild.textContent);

  localStorage.setItem("pendientes", JSON.stringify(pendientes));
  localStorage.setItem("realizadas", JSON.stringify(realizadas));
}

function guardarLocal(texto, realizada) {
  const key = realizada ? "realizadas" : "pendientes";
  const tareas = JSON.parse(localStorage.getItem(key)) || [];
  tareas.push(texto);
  localStorage.setItem(key, JSON.stringify(tareas));
}

// -------------------------------
// Cargar al iniciar
// -------------------------------
window.onload = async function() {
  if (navigator.onLine) {
    try {
      const res = await fetch("http://localhost/api/tareas.php");
      const data = await res.json();

      document.getElementById("pendientes").innerHTML = "";
      document.getElementById("realizadas").innerHTML = "";

      data.pendientes.forEach(t => crearTarea(t.texto, false));
      data.realizadas.forEach(t => crearTarea(t.texto, true));
    } catch (e) {
      console.warn("No se pudo conectar con BD, cargando localStorage");
      cargarDesdeLocal();
    }
  } else {
    cargarDesdeLocal();
  }
};

// -------------------------------
// Cargar desde localStorage
// -------------------------------
function cargarDesdeLocal() {
  const pendientes = JSON.parse(localStorage.getItem("pendientes")) || [];
  const realizadas = JSON.parse(localStorage.getItem("realizadas")) || [];

  pendientes.forEach(t => crearTarea(t, false));
  realizadas.forEach(t => crearTarea(t, true));
}

// -------------------------------
// Sincronizar cuando vuelva la conexión
// -------------------------------
window.addEventListener("online", () => {
  console.log("Conexión restaurada. Sincronizando tareas...");
  const pendientes = JSON.parse(localStorage.getItem("pendientes")) || [];
  const realizadas = JSON.parse(localStorage.getItem("realizadas")) || [];

  pendientes.forEach(t => fetch("http://localhost/api/tareas.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texto: t, realizada: false })
  }));

  realizadas.forEach(t => fetch("http://localhost/api/tareas.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texto: t, realizada: true })
  }));

  localStorage.clear();
});

  pendientes.forEach(t => crearTarea(t, false));
  realizadas.forEach(t => crearTarea(t, true));
};

