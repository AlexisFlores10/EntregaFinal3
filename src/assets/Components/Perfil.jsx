
import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { actualizarUsuario } from "../api/usuariosApi.js";

export function Perfil({
  usuario,
  setUsuario,
  setSesion,
  ordenes = [],
  onCerrarSesion
}) {
  const [nombre, setNombre] = useState(usuario?.nombre || "");
  const [correo, setCorreo] = useState(usuario?.correo || "");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    setNombre(usuario?.nombre || "");
    setCorreo(usuario?.correo || "");
    setMensaje("");
    setError("");
  }, [usuario]);

  // GUARDAR PERFIL

  const guardarPerfil = async (e) => {
    e.preventDefault();

    setError("");
    setMensaje("");

    const nombreLimpio = nombre.trim();
    const correoLimpio = correo.trim().toLowerCase();

    if (
      !nombreLimpio ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoLimpio)
    ) {
      setError("Ingresa un nombre y un correo válido.");
      return;
    }

    if (!usuario?.id) {
      setError("No se encontró la cuenta del usuario.");
      return;
    }

    setGuardando(true);

    try {
      const usuarioActualizado = await actualizarUsuario(
        usuario.id,
        {
          nombre: nombreLimpio,
          correo: correoLimpio
        }
      );

      const nuevaSesion = {
        id: usuarioActualizado.id,
        nombre: usuarioActualizado.nombre,
        correo: usuarioActualizado.correo,
        rol: usuarioActualizado.rol
      };

      localStorage.setItem(
        "usuario_tiket",
        JSON.stringify(usuarioActualizado)
      );

      localStorage.setItem(
        "sesion",
        JSON.stringify(nuevaSesion)
      );

      setUsuario(usuarioActualizado);
      setSesion?.(nuevaSesion);

      setMensaje("Perfil guardado correctamente.");
    } catch (error) {
      setError(error.message || "No se pudieron guardar los cambios.");
    } finally {
      setGuardando(false);
    }
  };

  // FILTRAR COMPRAS DEL USUARIO

  const ordenesUsuario = ordenes.filter((orden) => {
    if (
      orden.usuarioId !== undefined &&
      orden.usuarioId !== null
    ) {
      return String(orden.usuarioId) === String(usuario?.id);
    }

    return (
      orden.correo?.toLowerCase() ===
      usuario?.correo?.toLowerCase()
    );
  });

  return (
    <section className="perfil-wrapper">
      <h2>Mi Perfil</h2>

      <form onSubmit={guardarPerfil}>
        <div>
          <label htmlFor="perfil-nombre">Nombre</label>

          <input
            id="perfil-nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            disabled={guardando}
            required
          />
        </div>

        <div>
          <label htmlFor="perfil-correo">Correo</label>

          <input
            id="perfil-correo"
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            disabled={guardando}
            required
          />
        </div>

        {error && <p role="alert">{error}</p>}

        {mensaje && <p role="status">{mensaje}</p>}

        <button type="submit" disabled={guardando}>
          {guardando ? "Guardando..." : "Guardar perfil"}
        </button>

        {usuario && (
          <button
            type="button"
            onClick={onCerrarSesion}
            disabled={guardando}
          >
            Cerrar sesión
          </button>
        )}
      </form>

      <hr />

      <h3>Historial de compras</h3>

      {ordenesUsuario.length === 0 ? (
        <p>No tienes compras registradas todavía.</p>
      ) : (
        <ul>
          {ordenesUsuario.map((orden) => (
            <li key={orden.id}>
              <p>
                <strong>Orden:</strong> {orden.id}
                {" | "}
                <strong>Fecha:</strong> {orden.fechaCompra}
              </p>

              <p>
                <strong>Titular:</strong> {orden.titular}
                {" | "}
                <strong>Tarjeta:</strong> ** {orden.terminacion}
              </p>

              <p>
                <strong>Total:</strong> $
                {Number(orden.total || 0).toFixed(2)}
              </p>

              <ul>
                {(orden.boletos || []).map((boleto, index) => (
                  <li key={boleto.id || index}>
                    <p>
                      {boleto.evento || boleto.nombre || "Boleto"}
                      {" — Zona: "}
                      {boleto.zona || "General"}
                      {" x"}
                      {boleto.cantidad}
                    </p>

                    {boleto.entradas?.length > 0 ? (
                      <div className="boletos-qr">
                        {boleto.entradas.map((entrada) => (
                          <div
                            className="boleto-qr"
                            key={entrada.codigo}
                          >
                            <h4>Boleto electrónico</h4>

                            <QRCodeCanvas
                              value={entrada.valorQR || entrada.codigo}
                              size={180}
                              level="H"
                            />

                            <p>
                              <strong>Código:</strong>{" "}
                              {entrada.codigo}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>
                        Este boleto pertenece a una compra anterior
                        y no tiene QR generado.
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
