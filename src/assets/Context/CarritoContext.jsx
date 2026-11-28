
import {
  createContext,
  useContext,
  useEffect,
  useReducer
} from "react";

const CarritoContext = createContext(null);

function carritoReducer(state, action) {
  switch (action.type) {
    case "CARGAR_CARRITO":
      return action.payload;

    case "ACTUALIZAR_CARRITO":
      return action.payload;

    case "VACIAR_CARRITO":
      return [];

    default:
      return state;
  }
}

export function CarritoProvider({ children }) {
  const [items, dispatch] = useReducer(
    carritoReducer,
    []
  );

  const [propietario, setPropietario] = useReducer(
    (_, nuevoPropietario) => nuevoPropietario,
    null
  );

  useEffect(() => {
    if (propietario === null) return;

    localStorage.setItem(
      `carrito_tiket_${propietario}`,
      JSON.stringify(items)
    );
  }, [items, propietario]);

  const cargarCarrito = (id) => {
    if (!id) {
      setPropietario(null);
      dispatch({ type: "VACIAR_CARRITO" });
      return;
    }

    setPropietario(String(id));

    try {
      const guardado = JSON.parse(
        localStorage.getItem(`carrito_tiket_${id}`) || "[]"
      );

      dispatch({
        type: "CARGAR_CARRITO",
        payload: Array.isArray(guardado) ? guardado : []
      });
    } catch {
      dispatch({
        type: "CARGAR_CARRITO",
        payload: []
      });
    }
  };

  const actualizarCarrito = (nuevosItems) => {
    dispatch({
      type: "ACTUALIZAR_CARRITO",
      payload: nuevosItems
    });
  };

  const vaciarCarrito = () => {
    dispatch({ type: "VACIAR_CARRITO" });
  };

  return (
    <CarritoContext.Provider
      value={{
        items,
        actualizarCarrito,
        cargarCarrito,
        vaciarCarrito,
        dispatch
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  const contexto = useContext(CarritoContext);

  if (!contexto) {
    throw new Error(
      "useCarrito debe utilizarse dentro de CarritoProvider."
    );
  }

  return contexto;
}
