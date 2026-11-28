
import { useEffect, useState } from "react";
import { obtenerOrdenes } from "../api/ordenesApi.js";

function Reportes({ ordenes = [] }) {
  const [ordenesGuardadas, setOrdenesGuardadas] = useState(ordenes);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mesSeleccionado, setMesSeleccionado] = useState("");

  // CONSULTAR ÓRDENES MEDIANTE LA API

  useEffect(() => {
    let activo = true;

    const cargarOrdenes = async () => {
      try {
        setCargando(true);
        setError("");

        const datos = await obtenerOrdenes();

        if (activo) {
          setOrdenesGuardadas(datos);
        }
      } catch {
        if (activo) {
          setError("No se pudieron cargar los reportes.");
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    cargarOrdenes();

    return () => {
      activo = false;
    };
  }, []);

  // ACTUALIZAR CUANDO SE REGISTREN NUEVAS COMPRAS

  useEffect(() => {
    if (ordenes.length > 0) {
      setOrdenesGuardadas(ordenes);
    }
  }, [ordenes]);

  // CONVERTIR FECHAS AL FORMATO AÑO-MES

  const obtenerMes = (fecha) => {
    if (!fecha) return "";

    const texto = String(fecha);

    if (/^\d{4}-\d{2}-\d{2}/.test(texto)) {
      return texto.slice(0, 7);
    }

    const partes = texto.split("/");

    if (partes.length === 3) {
      const [dia, mes, anio] = partes;
      return `${anio}-${mes.padStart(2, "0")}`;
    }

    return "";
  };

  // FILTRAR POR PERÍODO

  const ordenesFiltradas = mesSeleccionado
    ? ordenesGuardadas.filter(
        (orden) =>
          obtenerMes(orden.fechaCompra) === mesSeleccionado
      )
    : ordenesGuardadas;

  // CALCULAR RESUMEN

  const totalVentas = ordenesFiltradas.reduce(
    (total, orden) => total + (Number(orden.total) || 0),
    0
  );

  const cantidadBoletos = ordenesFiltradas.reduce(
    (total, orden) =>
      total +
      (orden.boletos || []).reduce(
        (suma, boleto) =>
          suma + (Number(boleto.cantidad) || 0),
        0
      ),
    0
  );

  // CALCULAR VENTAS POR EVENTO

  const ventasPorEvento = new Map();

  ordenesFiltradas.forEach((orden) => {
    const boletos = orden.boletos || [];

    const subtotalOrden = boletos.reduce(
      (total, boleto) =>
        total +
        (Number(boleto.precio) || 0) *
        (Number(boleto.cantidad) || 0),
      0
    );

    const totalOrden = Number(orden.total) || 0;

    boletos.forEach((boleto) => {
      const nombreEvento =
        boleto.evento || boleto.nombre || "Evento sin nombre";

      const cantidad = Number(boleto.cantidad) || 0;

      const subtotalBoleto =
        (Number(boleto.precio) || 0) * cantidad;

      const factorDescuento =
        subtotalOrden > 0
          ? totalOrden / subtotalOrden
          : 0;

      const ventaNeta = subtotalBoleto * factorDescuento;

      const registro = ventasPorEvento.get(nombreEvento) || {
        nombre: nombreEvento,
        boletos: 0,
        ventas: 0
      };

      registro.boletos += cantidad;
      registro.ventas += ventaNeta;

      ventasPorEvento.set(nombreEvento, registro);
    });
  });

  const eventosOrdenados = Array.from(
    ventasPorEvento.values()
  ).sort((a, b) => b.ventas - a.ventas);

  if (cargando) {
    return (
      <section className="reportes">
        <h2>Reportes de ventas</h2>
        <p>Cargando reportes...</p>
      </section>
    );
  }

  return (
    <section className="reportes">
      <h2>Reportes de ventas</h2>

      {error && <p role="alert">{error}</p>}

      <div className="reportes-seccion">
        <label htmlFor="filtro-mes">
          Filtrar por mes:
        </label>

        <input
          id="filtro-mes"
          type="month"
          value={mesSeleccionado}
          onChange={(e) => setMesSeleccionado(e.target.value)}
        />

        {mesSeleccionado && (
          <button
            type="button"
            onClick={() => setMesSeleccionado("")}
          >
            Mostrar todas las ventas
          </button>
        )}
      </div>

      <div className="reportes-resumen">
        <article className="reporte-tarjeta">
          <h3>Ventas totales</h3>
          <p>${totalVentas.toFixed(2)}</p>
        </article>

        <article className="reporte-tarjeta">
          <h3>Órdenes realizadas</h3>
          <p>{ordenesFiltradas.length}</p>
        </article>

        <article className="reporte-tarjeta">
          <h3>Boletos vendidos</h3>
          <p>{cantidadBoletos}</p>
        </article>
      </div>

      <div className="reportes-seccion">
        <h3>Ventas por evento</h3>

        {eventosOrdenados.length === 0 ? (
          <p>Todavía no hay ventas registradas para este período.</p>
        ) : (
          <div className="reportes-tabla-contenedor">
            <table className="reportes-tabla">
              <thead>
                <tr>
                  <th>Evento</th>
                  <th>Boletos vendidos</th>
                  <th>Total de ventas</th>
                </tr>
              </thead>

              <tbody>
                {eventosOrdenados.map((evento) => (
                  <tr key={evento.nombre}>
                    <td>{evento.nombre}</td>
                    <td>{evento.boletos}</td>
                    <td>${evento.ventas.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="reportes-seccion">
        <h3>Historial de órdenes</h3>

        {ordenesFiltradas.length === 0 ? (
          <p>No hay órdenes registradas.</p>
        ) : (
          <div className="reportes-tabla-contenedor">
            <table className="reportes-tabla">
              <thead>
                <tr>
                  <th>Orden</th>
                  <th>Fecha</th>
                  <th>Titular</th>
                  <th>Correo</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {[...ordenesFiltradas].reverse().map((orden) => (
                  <tr key={orden.id}>
                    <td>{orden.id}</td>
                    <td>{orden.fechaCompra}</td>
                    <td>{orden.titular}</td>
                    <td>{orden.correo}</td>
                    <td>
                      ${(Number(orden.total) || 0).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default Reportes;
