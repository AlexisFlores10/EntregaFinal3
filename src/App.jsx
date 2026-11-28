
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  useNavigate
} from "react-router";

import "./App.css";

import Login from "./assets/Components/Login.jsx";
import BusquedaEventos from "./assets/Components/BusquedaEventos.jsx";
import AdministracionEventos from "./assets/Components/AdministracionEventos.jsx";
import Reportes from "./assets/Components/Reportes.jsx";
import { FechasBoletos } from "./assets/Components/FechasBoletos.jsx";
import { Perfil } from "./assets/Components/Perfil.jsx";
import { Carrito } from "./assets/Components/Carrito.jsx";
import { Pagos } from "./assets/Components/Pagos.jsx";

import { useSesion } from "./assets/Context/SesionContext.jsx";
import { useCarrito } from "./assets/Context/CarritoContext.jsx";
import RutaProtegida from "./assets/Components/RutaProtegida.jsx";

// CONTEXTO DE LA APLICACIÓN

const AplicacionContext = createContext(null);

function useAplicacion() {
  const contexto = useContext(AplicacionContext);

  if (!contexto) {
    throw new Error(
      "useAplicacion debe utilizarse dentro de AplicacionContext."
    );
  }

  return contexto;
}

// RECUPERAR ÓRDENES

const obtenerOrdenes = () => {
  try {
    const guardadas = JSON.parse(
      localStorage.getItem("ordenes_tiket") || "[]"
    );

    return Array.isArray(guardadas) ? guardadas : [];
  } catch {
    return [];
  }
};

// INICIO DE SESIÓN

function LoginRuta() {
  const { sesion, iniciarSesion } = useAplicacion();
  const navigate = useNavigate();

  if (sesion) {
    return <Navigate to="/eventos" replace />;
  }

  const manejarInicioSesion = (nuevaSesion) => {
    iniciarSesion(nuevaSesion);
    navigate("/eventos", { replace: true });
  };

  return <Login onLogin={manejarInicioSesion} />;
}

// ESTRUCTURA DE LAS PANTALLAS PRIVADAS

function LayoutPrivado() {
  const { sesion, cerrarSesion, cantidadBoletos } = useAplicacion();
  const navigate = useNavigate();

  const manejarCierreSesion = () => {
    cerrarSesion();
    navigate("/", { replace: true });
  };

  return (
    <div className="app">
      <header className="encabezado">
        <h1>TicketMarket</h1>

        <nav>
          <button onClick={() => navigate("/eventos")}>
            Inicio
          </button>

          {sesion.rol === "admin" ? (
            <>
              <button onClick={() => navigate("/admin")}>
                Administración
              </button>

              <button onClick={() => navigate("/reportes")}>
                Reportes
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("/boletos")}>
                Boletos
              </button>

              <button onClick={() => navigate("/carrito")}>
                Carrito ({cantidadBoletos})
              </button>

              <button onClick={() => navigate("/perfil")}>
                Perfil
              </button>
            </>
          )}

          <button onClick={manejarCierreSesion}>
            Cerrar sesión
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

// EVENTOS

function EventosRuta() {
  const { sesion } = useAplicacion();

  return <BusquedaEventos usuario={sesion} />;
}

// SELECCIÓN DE BOLETOS

function BoletosRuta() {
  const { items, setItems } = useAplicacion();
  const navigate = useNavigate();

  return (
    <FechasBoletos
      items={items}
      setItems={setItems}
      onIrACarrito={() => navigate("/carrito")}
    />
  );
}

// CARRITO

function CarritoRuta() {
  const { items, setItems, setTotalPagar } = useAplicacion();
  const navigate = useNavigate();

  const irAPagar = (total) => {
    setTotalPagar(total);
    navigate("/pagos");
  };

  return (
    <Carrito
      items={items}
      setItems={setItems}
      onIrAPagar={irAPagar}
    />
  );
}

// PAGOS

function PagosRuta() {
  const { items, setItems, totalPagar, actualizarOrdenes } =
    useAplicacion();

  return (
    <Pagos
      items={items}
      setItems={setItems}
      total={totalPagar}
      onCompraExitosa={actualizarOrdenes}
    />
  );
}

// PERFIL

function PerfilRuta() {
  const {
    usuario,
    setUsuario,
    guardarSesion,
    ordenes,
    cerrarSesion
  } = useAplicacion();

  const navigate = useNavigate();

  const manejarCierreSesion = () => {
    cerrarSesion();
    navigate("/", { replace: true });
  };

  return (
    <Perfil
      usuario={usuario}
      setUsuario={setUsuario}
      setSesion={guardarSesion}
      ordenes={ordenes}
      onCerrarSesion={manejarCierreSesion}
    />
  );
}

// REPORTES

function ReportesRuta() {
  const { ordenes } = useAplicacion();

  return <Reportes ordenes={ordenes} />;
}

// PÁGINA 404

function PaginaNoEncontrada() {
  const navigate = useNavigate();

  return (
    <section className="pagina-no-encontrada">
      <h2>404 - Página no encontrada</h2>

      <p>La página que buscas no existe.</p>

      <button onClick={() => navigate("/")}>
        Volver al inicio
      </button>
    </section>
  );
}

// COMPONENTE PRINCIPAL

function App() {
  const {
    sesion,
    iniciarSesion: guardarSesion,
    cerrarSesion: eliminarSesion
  } = useSesion();

  const {
    items,
    actualizarCarrito,
    cargarCarrito
  } = useCarrito();

  const [usuario, setUsuario] = useState(() => {
    try {
      const guardado = JSON.parse(
        localStorage.getItem("usuario_tiket") || "null"
      );

      return guardado || sesion;
    } catch {
      return sesion;
    }
  });

  const [ordenes, setOrdenes] = useState(obtenerOrdenes);
  const [totalPagar, setTotalPagar] = useState(null);

  // CARGAR EL CARRITO DE LA SESIÓN ACTUAL

  useEffect(() => {
    if (sesion && sesion.rol !== "admin") {
      cargarCarrito(sesion.id);
    } else {
      cargarCarrito(null);
    }
  }, []);

  // GUARDAR ÓRDENES

  useEffect(() => {
    localStorage.setItem(
      "ordenes_tiket",
      JSON.stringify(ordenes)
    );
  }, [ordenes]);

  // INICIAR SESIÓN

  const iniciarSesion = (nuevaSesion) => {
    const propietario =
      nuevaSesion.rol === "admin"
        ? null
        : nuevaSesion.id;

    cargarCarrito(propietario);
    setUsuario(nuevaSesion);
    setTotalPagar(null);

    guardarSesion(nuevaSesion);

    localStorage.setItem(
      "usuario_tiket",
      JSON.stringify(nuevaSesion)
    );
  };

  // CERRAR SESIÓN

  const cerrarSesion = () => {
    cargarCarrito(null);
    setUsuario(null);
    setTotalPagar(null);

    eliminarSesion();

    localStorage.removeItem("usuario_tiket");
  };

  // REGISTRAR COMPRA

  const actualizarOrdenes = (nuevaOrden) => {
    if (!nuevaOrden) return;

    const ordenConUsuario = {
      ...nuevaOrden,
      usuarioId: sesion?.id
    };

    setOrdenes((actuales) => [
      ...actuales,
      ordenConUsuario
    ]);

    setTotalPagar(null);
  };

  // CONTAR BOLETOS DEL CARRITO

  const cantidadBoletos = items.reduce(
    (total, item) =>
      total + (Number(item.cantidad) || 0),
    0
  );

  // COMPARTIR DATOS CON LAS RUTAS

  const valorContexto = {
    sesion,
    iniciarSesion,
    guardarSesion,
    cerrarSesion,
    items,
    setItems: actualizarCarrito,
    usuario,
    setUsuario,
    ordenes,
    totalPagar,
    setTotalPagar,
    actualizarOrdenes,
    cantidadBoletos
  };

  // CONFIGURAR REACT ROUTER

  const router = useMemo(
    () =>
      createBrowserRouter(
        [
          {
            path: "/",
            element: <LoginRuta />
          },
          {
            element: <RutaProtegida />,
            children: [
              {
                element: <LayoutPrivado />,
                children: [
                  {
                    path: "/eventos",
                    element: <EventosRuta />
                  },
                  {
                    element: (
                      <RutaProtegida rolesPermitidos={["admin"]} />
                    ),
                    children: [
                      {
                        path: "/admin",
                        element: <AdministracionEventos />
                      },
                      {
                        path: "/reportes",
                        element: <ReportesRuta />
                      }
                    ]
                  },
                  {
                    element: (
                      <RutaProtegida
                        rolesPermitidos={["cliente", "organizador"]}
                      />
                    ),
                    children: [
                      {
                        path: "/boletos",
                        element: <BoletosRuta />
                      },
                      {
                        path: "/carrito",
                        element: <CarritoRuta />
                      },
                      {
                        path: "/pagos",
                        element: <PagosRuta />
                      },
                      {
                        path: "/perfil",
                        element: <PerfilRuta />
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            path: "*",
            element: <PaginaNoEncontrada />
          }
        ],
        {
          basename: import.meta.env.BASE_URL
        }
      ),
    []
  );

  return (
    <AplicacionContext.Provider value={valorContexto}>
      <RouterProvider router={router} />
    </AplicacionContext.Provider>
  );
}

export default App;
