# TicketMarket

## 1. Descripción del proyecto

TicketMarket es una aplicación web desarrollada con React que permite consultar eventos, seleccionar boletos y realizar compras mediante un proceso de pago simulado. También cuenta con un panel de administración para gestionar eventos y consultar reportes de ventas.

El proyecto implementa una interfaz adaptable, almacenamiento local y funcionalidades de aplicación web progresiva (PWA).

## 2. Tecnologías utilizadas

- React 19
- JavaScript
- HTML5
- CSS3
- Vite 8
- React Router
- Context API
- LocalStorage
- qrcode.react
- Git y GitHub
- GitHub Pages

## 3. Estructura del proyecto

```text
TicketMarket/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── public/
│   ├── img/
│   ├── favicon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icons.svg
│   ├── manifest.webmanifest
│   └── sw.js
│
├── src/
│   ├── assets/
│   │   ├── Components/
│   │   ├── Context/
│   │   ├── Data/
│   │   ├── Imagenes/
│   │   └── api/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

### Descripción de las carpetas principales

- **public:** contiene recursos estáticos, iconos, imágenes públicas y archivos necesarios para la PWA.
- **src/assets/Components:** contiene los componentes funcionales de la aplicación.
- **src/assets/Context:** contiene los contextos de React utilizados para compartir y administrar información.
- **src/assets/Data:** almacena los datos iniciales de usuarios y eventos.
- **src/assets/Imagenes:** contiene las imágenes utilizadas por los componentes.
- **src/assets/api:** contiene las funciones para gestionar usuarios, eventos y órdenes de compra.
- **.github/workflows:** contiene el flujo automatizado para compilar y desplegar la aplicación.

### Archivos principales

- **App.jsx:** organiza las vistas, la navegación y las funcionalidades principales.
- **App.css:** contiene los estilos principales de la aplicación.
- **index.css:** define los estilos generales.
- **main.jsx:** inicializa React y configura los proveedores de contexto y el registro del Service Worker.
- **package.json:** contiene las dependencias y los comandos del proyecto.
- **vite.config.js:** configura el entorno de Vite y la ruta base de publicación.

## 4. Funcionalidades principales

- Inicio de sesión y registro de usuarios.
- Control de acceso según el rol del usuario.
- Consulta, búsqueda y filtrado de eventos.
- Registro, edición y eliminación de eventos.
- Selección de fechas, zonas y cantidades de boletos.
- Carrito de compras con aplicación de códigos de descuento.
- Simulación del proceso de pago.
- Generación de códigos QR para los boletos.
- Administración del perfil del usuario.
- Consulta del historial de compras.
- Panel de administración.
- Reportes de ventas e ingresos.
- Almacenamiento de información mediante LocalStorage.
- Instalación como aplicación web progresiva (PWA).

## 5. Inventario de componentes

La aplicación está organizada mediante componentes funcionales de React, cada uno encargado de una parte específica del sistema.

- **Login.jsx:** permite iniciar sesión mediante cuentas de prueba y registrar nuevos usuarios.
- **RutaProtegida.jsx:** controla el acceso a determinadas vistas según el rol del usuario.
- **BusquedaEventos.jsx:** permite consultar, buscar y filtrar los eventos disponibles.
- **AdministracionEventos.jsx:** permite registrar, editar y eliminar eventos, así como administrar sus características.
- **FechasBoletos.jsx:** permite seleccionar fechas, zonas y cantidades de boletos.
- **Carrito.jsx:** muestra los boletos seleccionados, permite modificar cantidades y aplicar códigos de descuento.
- **Pagos.jsx:** simula el proceso de pago, valida la información ingresada y registra las compras realizadas.
- **Perfil.jsx:** permite consultar y actualizar la información del usuario, revisar compras y visualizar los códigos QR.
- **Reportes.jsx:** presenta información relacionada con las ventas y los ingresos.

## 6. Administración del estado

Para controlar la información de la aplicación se utilizan diferentes herramientas de React:

- **useState:** administra estados locales como formularios, cantidades de boletos, mensajes y vistas.
- **useEffect:** ejecuta operaciones cuando se producen cambios en determinados estados, incluyendo la sincronización de información con LocalStorage.
- **useReducer:** centraliza las operaciones de registro, actualización y eliminación de eventos.
- **Context API:** permite compartir información entre componentes sin necesidad de pasar propiedades por múltiples niveles.

### Contextos implementados

- **SesionContext.jsx:** administra la información y las operaciones relacionadas con la sesión.
- **EventosContext.jsx:** administra los eventos mediante acciones del reducer.
- **CarritoContext.jsx:** centraliza la información y las operaciones del carrito de compras.

## 7. Almacenamiento de datos

La aplicación utiliza LocalStorage para conservar información en el navegador, incluyendo:

- Sesión del usuario.
- Usuarios registrados.
- Eventos.
- Carritos de compra.
- Órdenes de compra.

Los datos se almacenan localmente en el navegador y no se sincronizan con una base de datos externa.

## 8. Datos de prueba

El proyecto utiliza información de prueba para representar las operaciones de una plataforma de venta de boletos.

### Usuarios de prueba

| Correo electrónico | Contraseña | Rol |
| cliente@gmail.com | 123456 | Cliente |
| admin@gmail.com | 123456 | Administrador |
| organizador@gmail.com | 123456 | Organizador |

Los usuarios registrados desde la aplicación se almacenan localmente y reciben el rol de cliente.

### Información de los eventos

Los eventos iniciales están definidos en los archivos de datos del proyecto. Cada evento contiene información como nombre, descripción, categoría, fecha, hora, lugar, imagen, zonas, precios y disponibilidad de boletos.

El administrador puede modificar esta información desde el panel correspondiente.

## 9. Proceso de compra

El proceso de compra se desarrolla de la siguiente manera:

1. El cliente consulta los eventos disponibles.
2. Selecciona un evento, una fecha, una zona y la cantidad de boletos.
3. Agrega los boletos al carrito.
4. Revisa el resumen de la compra y puede aplicar un código de descuento.
5. Completa el formulario del pago simulado.
6. Si la operación es exitosa, se registra la orden y se actualiza la información correspondiente de disponibilidad.
7. Se generan códigos QR para los boletos adquiridos.
8. El cliente puede consultar sus compras desde su perfil.

## 10. Aplicación web progresiva (PWA)

TicketMarket incorpora características de una aplicación web progresiva:

- **Manifest:** define el nombre, los iconos y la configuración de instalación.
- **Service Worker:** permite gestionar recursos de la aplicación y su funcionamiento mediante caché.
- **Iconos:** proporciona diferentes tamaños de iconos para la instalación.
- **Instalación:** permite instalar la aplicación en dispositivos y navegadores compatibles.

## 11. Limitaciones del proyecto

- No cuenta con un backend ni una base de datos externa.
- Los pagos son simulados y no realizan transacciones reales.
- Los códigos QR se generan desde la aplicación y no representan una validación externa.
- La información se conserva en el almacenamiento local del navegador.
- No se implementó la recuperación de contraseñas mediante correo electrónico.
- La persistencia depende del navegador y del dispositivo donde se utiliza la aplicación.

## 12. Decisiones de diseño y arquitectura

Durante el desarrollo de TicketMarket se tomaron decisiones para mantener una estructura organizada y facilitar el mantenimiento de la aplicación.

- **Componentes independientes:** las funcionalidades se distribuyeron en componentes para separar responsabilidades y facilitar las modificaciones.
- **Context API:** se utilizó para compartir información de la sesión, los eventos y el carrito.
- **LocalStorage:** se eligió para conservar información en el navegador sin implementar una base de datos externa.
- **Datos locales:** los usuarios y eventos iniciales se definieron en archivos JavaScript.
- **Operaciones simuladas:** se implementaron procesos de prueba para representar las compras y los pagos.
- **React Router:** permite organizar la navegación entre las diferentes vistas.
- **Vite:** proporciona el entorno de desarrollo y la compilación del proyecto.

## 13. Ejecución del proyecto

### Requisitos

- Node.js
- npm
- Visual Studio Code (recomendado)

### Instalación de dependencias

```bash
npm install
```

En Windows PowerShell, si existe una restricción de ejecución de scripts:

```powershell
npm.cmd install
```

### Ejecutar en modo desarrollo

```powershell
npm.cmd run dev
```

### Comprobar el código

```powershell
npm.cmd run lint
```

### Compilar para producción

```powershell
npm.cmd run build
```

### Previsualizar la versión compilada

```powershell
npm.cmd run preview
```

## 14. Control de versiones y despliegue

El proyecto utiliza GitFlow para organizar el desarrollo mediante ramas:

- **main:** contiene la versión estable del proyecto.
- **develop:** integra los cambios de desarrollo.
- **feature:** permite desarrollar funcionalidades de manera independiente.
- **release/1.0.0:** prepara la primera versión estable.

La versión inicial estable está identificada mediante la etiqueta `v1.0.0`.

El repositorio se encuentra alojado en GitHub y utiliza GitHub Actions para automatizar la compilación y publicación en GitHub Pages.

### Repositorio

https://github.com/AlexisFlores10/EntregaFinal3

### Aplicación publicada

https://alexisflores10.github.io/EntregaFinal3/

## 15. Autoría

Proyecto académico desarrollado como parte de la implementación del prototipo TicketMarket en React.
