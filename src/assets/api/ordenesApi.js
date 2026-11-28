
const CLAVE_ORDENES = "ordenes_tiket";

// CONSULTAR ÓRDENES
export async function obtenerOrdenes() {
  await new Promise((resolve) => setTimeout(resolve, 300));

  try {
    const ordenes = JSON.parse(
      localStorage.getItem(CLAVE_ORDENES) || "[]"
    );

    return Array.isArray(ordenes) ? ordenes : [];
  } catch {
    return [];
  }
}

// REGISTRAR ORDEN
export async function registrarOrden(nuevaOrden) {
  const actuales = await obtenerOrdenes();

  const orden = {
    ...nuevaOrden,
    id: nuevaOrden.id ?? Date.now()
  };

  const actualizadas = [...actuales, orden];

  localStorage.setItem(
    CLAVE_ORDENES,
    JSON.stringify(actualizadas)
  );

  return orden;
}

// ACTUALIZAR ORDEN
export async function actualizarOrden(id, datosActualizados) {
  const actuales = await obtenerOrdenes();

  const actualizadas = actuales.map((orden) =>
    String(orden.id) === String(id)
      ? { ...orden, ...datosActualizados }
      : orden
  );

  localStorage.setItem(
    CLAVE_ORDENES,
    JSON.stringify(actualizadas)
  );

  return actualizadas;
}
