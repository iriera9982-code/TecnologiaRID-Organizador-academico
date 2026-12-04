
// TecnologiaRID - Organizador académico

// Obtener las tareas guardadas
function obtenerTareas() {
    return JSON.parse(localStorage.getItem("tareas")) || [];
}

// Guardar las tareas
function guardarTareas(tareas) {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// Registrar una nueva tarea
const formulario = document.getElementById("formulario-tarea");

if (formulario) {
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const titulo = document.getElementById("titulo").value.trim();
        const asignatura = document.getElementById("asignatura").value.trim();
        const fecha = document.getElementById("fecha").value;
        const prioridad = document.getElementById("prioridad").value;
        const mensaje = document.getElementById("mensaje");

        if (!titulo || !asignatura || !fecha || !prioridad) {
            mensaje.textContent = "Por favor, completa todos los campos.";
            return;
        }

        const tareas = obtenerTareas();

        const nuevaTarea = {
            id: Date.now(),
            titulo: titulo,
            asignatura: asignatura,
            fecha: fecha,
            prioridad: prioridad,
            completada: false
        };

        tareas.push(nuevaTarea);
        guardarTareas(tareas);

        mensaje.textContent = "¡Tarea registrada correctamente!";

        formulario.reset();
    });
}

// Mostrar las tareas registradas
function mostrarTareas() {
    const lista = document.getElementById("lista-tareas");

    if (!lista) return;

    const tareas = obtenerTareas();
    lista.replaceChildren();

    if (tareas.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "Todavía no tienes tareas registradas.";
        lista.appendChild(aviso);
        return;
    }

    tareas.forEach(function(tarea) {
        const articulo = document.createElement("article");
        articulo.className = "tarea";

        const titulo = document.createElement("h3");
        titulo.textContent = tarea.titulo;

        const asignatura = document.createElement("p");
        asignatura.textContent = "Asignatura: " + tarea.asignatura;

        const fecha = document.createElement("p");
        fecha.textContent = "Fecha de entrega: " + tarea.fecha;

        const prioridad = document.createElement("p");
        prioridad.textContent = "Prioridad: " + tarea.prioridad;

        const estado = document.createElement("p");
        estado.textContent = tarea.completada
            ? "Estado: Completada"
            : "Estado: Pendiente";

        articulo.append(titulo, asignatura, fecha, prioridad, estado);

        const botonCompletar = document.createElement("button");
        botonCompletar.type = "button";
        botonCompletar.textContent = tarea.completada
            ? "Marcar como pendiente"
            : "Completar tarea";

        botonCompletar.addEventListener("click", function() {
            cambiarEstado(tarea.id);
        });

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.className = "eliminar";

        botonEliminar.addEventListener("click", function() {
            eliminarTarea(tarea.id);
        });

        articulo.append(botonCompletar, botonEliminar);
        lista.appendChild(articulo);
    });
}

// Cambiar el estado de una tarea
function cambiarEstado(id) {
    const tareas = obtenerTareas();

    const actualizadas = tareas.map(function(tarea) {
        if (tarea.id === id) {
            tarea.completada = !tarea.completada;
        }

        return tarea;
    });

    guardarTareas(actualizadas);
    mostrarTareas();
    actualizarResumen();
}

// Eliminar una tarea
function eliminarTarea(id) {
    const tareas = obtenerTareas();
    const actualizadas = tareas.filter(function(tarea) {
        return tarea.id !== id;
    });

    guardarTareas(actualizadas);
    mostrarTareas();
    actualizarResumen();
}

// Actualizar el resumen del Dashboard
function actualizarResumen() {
    const tareas = obtenerTareas();

    const pendientes = tareas.filter(function(tarea) {
        return !tarea.completada;
    }).length;

    const completadas = tareas.filter(function(tarea) {
        return tarea.completada;
    }).length;

    const elementoPendientes = document.getElementById("pendientes");
    const elementoCompletadas = document.getElementById("completadas");
    const elementoTotal = document.getElementById("total");

    if (elementoPendientes) {
        elementoPendientes.textContent = pendientes;
    }

    if (elementoCompletadas) {
        elementoCompletadas.textContent = completadas;
    }

    if (elementoTotal) {
        elementoTotal.textContent = tareas.length;
    }
}

// Ejecutar las funciones al abrir cada página
mostrarTareas();
actualizarResumen();
