
import { eventos } from "../Data/eventos.js";

// CONSULTAR EVENTOS

export async function obtenerEventos() {
  await new Promise((resolve) => setTimeout(resolve, 300));

  try {
    const guardados = JSON.parse(
      localStorage.getItem("eventos") || "null"
    );

    return Array.isArray(guardados) ? guardados : eventos;
  } catch {
    return eventos;
  }
}

// AGREGAR EVENTO

export async function agregarEvento(nuevoEvento) {
  const actuales = await obtenerEventos();

  const actualizados = [
    ...actuales,
    { ...nuevoEvento, id: Date.now() }
  ];

  localStorage.setItem("eventos", JSON.stringify(actualizados));

  return actualizados;
}

// ACTUALIZAR EVENTO

export async function actualizarEvento(id, datosActualizados) {
  const actuales = await obtenerEventos();

  const actualizados = actuales.map((evento) =>
    String(evento.id) === String(id)
      ? { ...evento, ...datosActualizados }
      : evento
  );

  localStorage.setItem("eventos", JSON.stringify(actualizados));

  return actualizados;
}

// ELIMINAR EVENTO

export async function eliminarEvento(id) {
  const actuales = await obtenerEventos();

  const actualizados = actuales.filter(
    (evento) => String(evento.id) !== String(id)
  );

  localStorage.setItem("eventos", JSON.stringify(actualizados));

  return actualizados;
}
