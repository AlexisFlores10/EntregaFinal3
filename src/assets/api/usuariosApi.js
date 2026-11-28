
import { usuarios } from "../Data/usuarios.js";

// CONSULTAR USUARIOS
export async function obtenerUsuarios() {
  await new Promise((resolve) => setTimeout(resolve, 300));

  try {
    const registrados = JSON.parse(
      localStorage.getItem("usuariosRegistrados") || "[]"
    );

    const usuariosCombinados = [...usuarios];

    registrados.forEach((registrado) => {
      const indice = usuariosCombinados.findIndex(
        (u) => String(u.id) === String(registrado.id)
      );

      if (indice >= 0) {
        usuariosCombinados[indice] = registrado;
      } else {
        usuariosCombinados.push(registrado);
      }
    });

    return usuariosCombinados;
  } catch {
    return [...usuarios];
  }
}

// REGISTRAR USUARIO
export async function registrarUsuario(nuevoUsuario) {
  const actuales = await obtenerUsuarios();

  const existe = actuales.some(
    (usuario) =>
      usuario.correo.toLowerCase() ===
      nuevoUsuario.correo.trim().toLowerCase()
  );

  if (existe) {
    throw new Error("Este correo ya está registrado.");
  }

  const usuario = {
    ...nuevoUsuario,
    id: Date.now(),
    correo: nuevoUsuario.correo.trim().toLowerCase(),
    rol: "cliente"
  };

  const registrados = JSON.parse(
    localStorage.getItem("usuariosRegistrados") || "[]"
  );

  localStorage.setItem(
    "usuariosRegistrados",
    JSON.stringify([...registrados, usuario])
  );

  return usuario;
}

// ACTUALIZAR USUARIO
export async function actualizarUsuario(id, datosActualizados) {
  const actuales = await obtenerUsuarios();

  const usuarioExistente = actuales.find(
    (u) => String(u.id) === String(id)
  );

  if (!usuarioExistente) {
    throw new Error("No se encontró el usuario.");
  }

  const nuevoCorreo = datosActualizados.correo.trim().toLowerCase();

  const correoExiste = actuales.some(
    (u) =>
      String(u.id) !== String(id) &&
      u.correo.toLowerCase() === nuevoCorreo
  );

  if (correoExiste) {
    throw new Error("Este correo ya está registrado.");
  }

  const usuarioActualizado = {
    ...usuarioExistente,
    ...datosActualizados,
    correo: nuevoCorreo
  };

  const registrados = JSON.parse(
    localStorage.getItem("usuariosRegistrados") || "[]"
  );

  const indice = registrados.findIndex(
    (u) => String(u.id) === String(id)
  );

  if (indice >= 0) {
    registrados[indice] = usuarioActualizado;
  } else {
    registrados.push(usuarioActualizado);
  }

  localStorage.setItem(
    "usuariosRegistrados",
    JSON.stringify(registrados)
  );

  return usuarioActualizado;
}

// INICIAR SESIÓN
export async function iniciarSesion(correo, password) {
  const actuales = await obtenerUsuarios();

  const usuario = actuales.find(
    (u) =>
      u.correo.toLowerCase() === correo.trim().toLowerCase() &&
      u.password === password
  );

  if (!usuario) {
    throw new Error("Correo o contraseña incorrectos.");
  }

  return usuario;
}
