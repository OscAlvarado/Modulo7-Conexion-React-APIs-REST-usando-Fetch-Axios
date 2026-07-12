# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


------------


# Colegio San Marcos — Frontend de Gestión de Alumnos

Aplicación web educativa desarrollada con **React** y **Vite** para consultar y gestionar información básica de alumnos del Colegio San Marcos. El frontend se comunica con una API REST mediante Axios y utiliza variables de entorno para definir la URL del servidor y la clave de acceso.

## Descripción del proyecto

El proyecto presenta una interfaz inicial para un sistema de gestión escolar. Actualmente permite cargar una lista de alumnos desde una API, buscar estudiantes por nombre, filtrar por grado y consultar el detalle de un alumno seleccionado.

También incluye componentes de práctica para trabajar conceptos fundamentales de React, como estado local, eventos, formularios, renderizado condicional y efectos secundarios.

## Funcionalidades implementadas

### Interfaz principal

- Encabezado del sistema con identificación del usuario activo.
- Consulta de alumnos desde una API REST.
- Búsqueda de alumnos por nombre.
- Filtrado por grado: 7.º, 8.º y 9.º.
- Visualización del número de resultados encontrados.
- Tarjeta individual para cada alumno.
- Cambio local del estado de matrícula entre activa e inactiva.
- Consulta del detalle de un alumno por su identificador.

### Capa de servicios

El archivo `src/services/alumnosService.js` contiene funciones para:

- Obtener todos los alumnos.
- Obtener un alumno por ID.
- Crear un alumno.
- Actualizar parcialmente un alumno.

### Componentes de práctica incluidos

- `CampoTexto`: captura texto y muestra la cantidad de caracteres.
- `Contador`: incrementa, disminuye y reinicia un contador.
- `Interruptor`: alterna un estado entre encendido y apagado.
- `MensajeBienvenida`: demuestra el uso básico de `useEffect`.
- `FormularioCrear`: estructura inicial para registrar alumnos.

> Algunos componentes de práctica están creados, pero todavía no se encuentran integrados en la interfaz principal.

## Tecnologías utilizadas

- **React 19**: construcción de componentes y gestión del estado de la interfaz.
- **React DOM**: renderizado de la aplicación en el navegador.
- **Vite 8**: servidor de desarrollo y compilación para producción.
- **Axios**: comunicación con la API REST.
- **Oxlint**: análisis estático del código.
- **JavaScript con módulos ES**.
- **CSS**.

## Requisitos previos

Antes de ejecutar el proyecto, instala:

- **Node.js 20.19 o superior**, o **Node.js 22.12 o superior**.
- **npm**, incluido con Node.js.
- Una API REST compatible con las rutas utilizadas por el frontend.

Puedes comprobar las versiones instaladas con:

```bash
node --version
npm --version
```

## Instalación

1. Clona o descarga el repositorio.
2. Abre una terminal en la carpeta raíz del proyecto.
3. Instala las dependencias:

```bash
npm install
```

Para una instalación reproducible basada en `package-lock.json`, también puedes utilizar:

```bash
npm ci
```

## Configuración de variables de entorno

El proyecto utiliza las siguientes variables:

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API REST. |
| `VITE_API_KEY` | Clave enviada en el encabezado `x-api-key`. |

Copia el archivo de ejemplo:

```bash
cp .env.example .env
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Luego configura el archivo `.env`:

```env
VITE_API_URL=http://localhost:3000/api
VITE_API_KEY=tu_clave_de_api
```

La URL debe corresponder al servidor backend. Como los servicios agregan rutas como `/alumnos`, una URL base terminada en `/api` producirá solicitudes como:

```text
GET http://localhost:3000/api/alumnos
```

> No publiques el archivo `.env` ni compartas claves reales de acceso.

## Ejecución en desarrollo

Inicia el servidor de Vite:

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local de la aplicación, normalmente:

```text
http://localhost:5173
```

El backend debe estar activo y permitir solicitudes desde la dirección utilizada por el frontend.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con recarga automática. |
| `npm run build` | Genera la versión optimizada para producción en `dist/`. |
| `npm run preview` | Ejecuta una vista previa local de la compilación. |
| `npm run lint` | Analiza el código con Oxlint. |

## Contrato esperado de la API

### Obtener todos los alumnos

```http
GET /alumnos
```

Respuesta esperada:

```json
[
  {
    "id": 1,
    "nombre": "Ana",
    "apellido": "López",
    "grado": "7to",
    "seccion": "A"
  }
]
```

### Obtener un alumno por ID

```http
GET /alumnos/:id
```

Ejemplo:

```http
GET /alumnos/1
```

### Crear un alumno

```http
POST /alumnos
Content-Type: application/json
x-api-key: tu_clave_de_api
```

Cuerpo esperado:

```json
{
  "nombre": "Ana",
  "apellido": "López",
  "grado": "7to",
  "seccion": "A"
}
```

### Actualizar un alumno

```http
PATCH /alumnos/:id
Content-Type: application/json
x-api-key: tu_clave_de_api
```

Ejemplo de cuerpo:

```json
{
  "seccion": "B"
}
```

## Estructura del proyecto

```text
proyecto_clases_septimo_modulo-main/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/
│   │   └── axiosConfig.js
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── CampoTexto.jsx
│   │   ├── Contador.jsx
│   │   ├── DetalleAlumno.jsx
│   │   ├── Encabezado.jsx
│   │   ├── FormularioCrear.jsx
│   │   ├── Interruptor.jsx
│   │   ├── ListaAlumnos.jsx
│   │   ├── MensajeBienvenida.jsx
│   │   └── TarjetaAlumno.jsx
│   ├── services/
│   │   └── alumnosService.js
│   ├── utils/
│   │   └── manejarError.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## Organización interna

- `src/api/axiosConfig.js`: crea la instancia de Axios con URL base, tiempo de espera y encabezados comunes.
- `src/services/alumnosService.js`: centraliza las solicitudes HTTP relacionadas con alumnos.
- `src/components/`: contiene los componentes visuales y de práctica.
- `src/utils/manejarError.js`: transforma errores HTTP en mensajes comprensibles.
- `src/App.jsx`: integra el encabezado, la lista y el detalle del alumno.
- `src/main.jsx`: punto de entrada de React.

## Estado técnico actual

La versión analizada:

- Instala sus dependencias correctamente.
- Compila correctamente con `npm run build`.
- No reporta vulnerabilidades conocidas durante la instalación.
- Presenta advertencias de lint, pero no errores de compilación.

### Aspectos pendientes de mejora

- El formulario de creación aún no está integrado en `App.jsx`.
- La función `validarCampos` de `FormularioCrear.jsx` no devuelve actualmente el objeto de errores.
- Las referencias visuales de errores usan `error` en lugar de `errores`.
- El detalle del alumno debería volver a consultarse cuando cambie `idAlumno`.
- Hay importaciones, variables e imágenes sin uso en `App.jsx`.
- La utilidad `manejarError` todavía no se utiliza en los componentes.
- Falta incorporar una interfaz para actualizar alumnos.
- No existe una función de eliminación en la capa de servicios.
- El estado de matrícula de cada tarjeta es únicamente local y no se guarda en la API.
- `App.css` está vacío y la aplicación utiliza principalmente los estilos base de `index.css`.
- Conviene agregar indicadores de carga y mensajes visibles cuando una solicitud falla.

## Compilación para producción

Genera los archivos optimizados con:

```bash
npm run build
```

El resultado se guardará en:

```text
dist/
```

Puedes comprobar la compilación localmente con:

```bash
npm run preview
```

## Seguridad

- Las variables de Vite se integran en el código del navegador durante la compilación.
- Una clave almacenada en `VITE_API_KEY` no debe considerarse un secreto privado, porque puede ser inspeccionada por el usuario final.
- La API debe validar permisos en el servidor y no depender únicamente de una clave incluida en el frontend.
- No confirmes archivos `.env` con credenciales reales en el repositorio.
- El archivo `.gitignore` debe incluir `.env` antes de publicar el proyecto en un repositorio remoto.

## Objetivo académico

Este proyecto permite practicar:

- Creación y reutilización de componentes.
- Uso de `useState` y `useEffect`.
- Comunicación entre componentes mediante propiedades.
- Renderizado condicional y listas.
- Formularios controlados.
- Consumo de una API REST con Axios.
- Separación entre interfaz, servicios y utilidades.
- Configuración mediante variables de entorno.
- Compilación y análisis estático de una aplicación React.

## Licencia

El proyecto no incluye actualmente un archivo de licencia. Antes de distribuirlo o reutilizarlo públicamente, agrega una licencia que defina expresamente las condiciones de uso.