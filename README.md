# Frontend-React | Organizador de enlaces

**[▶ Probar demo web](https://victornuneez.github.io/Frontend-React/)** · [Ver backend de la API](https://github.com/victornuneez/API-REST)

> Demo apta para abrir desde el navegador del celular. Comparte datos de prueba con la versión VanillaJS; la API alojada en Render puede tardar en responder al primer acceso.

Aplicación web de una sola página (SPA) desarrollada con React, JSX, Vite y CSS puro. Permite organizar recursos de aprendizaje por etiquetas, consultar sus detalles, crear y editar enlaces, votar, comentar y eliminar recursos.

Proyecto académico orientado a practicar componentes reutilizables, renderizado declarativo, gestión de estado con hooks e integración con una API REST.

## Funcionalidades

- Listar enlaces y filtrarlos por categoría.
- Consultar descripción, URL, etiqueta, votos y comentarios.
- Crear enlaces y editar sus datos existentes.
- Votar, comentar y eliminar recursos.
- Navegar entre vistas sin recargar la página.
- Mostrar estados de carga, errores y resultados vacíos.

## Tecnologías

| Tecnología | Responsabilidad |
| --- | --- |
| React 19 | Componentes y renderizado declarativo |
| JSX | Descripción de la interfaz |
| Vite 8 | Servidor de desarrollo y compilación |
| useState y useEffect | Estado y sincronización con la API |
| Fetch API | Peticiones HTTP |
| CSS3 | Estilos propios y diseño adaptable |
| ESLint | Análisis estático del código |

## Arquitectura

```mermaid
flowchart TD
    U[Usuario] --> A[Componentes React]
    A --> S[Estado compartido en App.jsx]
    S --> F[Capa API: Fetch]
    A --> F
    F -->|HTTP y JSON| B[API-REST: Node.js y Express]
    B --> D[(MongoDB)]
```

La aplicación consume el repositorio [API-REST](https://github.com/victornuneez/API-REST). La versión [Frontend-VanillaJS](https://github.com/victornuneez/Frontend-VanillaJS) utiliza el mismo backend y permite comparar dos formas de construir la misma interfaz.

## Estructura del proyecto

```text
Frontend-React/
├── README.md
└── Frontend-React/
    ├── index.html
    ├── vite.config.js
    ├── eslint.config.js
    ├── package.json
    ├── package-lock.json
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── styles.css
        ├── api/
        │   └── api.js
        └── components/
            ├── TagsFilter.jsx
            ├── LinksList.jsx
            ├── LinkDetails.jsx
            ├── CreateLink.jsx
            └── UpdateLink.jsx
```

## Componentes y responsabilidades

| Archivo | Responsabilidad |
| --- | --- |
| main.jsx | Monta la aplicación mediante createRoot e importa los estilos. |
| App.jsx | Coordina las vistas, filtros, enlaces, etiquetas y operaciones compartidas. |
| TagsFilter.jsx | Muestra las etiquetas y permite seleccionar un filtro. |
| LinksList.jsx | Presenta las tarjetas, el estado vacío y el botón de creación. |
| LinkDetails.jsx | Consulta los detalles y gestiona votos, comentarios, edición y eliminación. |
| CreateLink.jsx | Formulario controlado para crear recursos. |
| UpdateLink.jsx | Carga los datos existentes y permite editarlos. |
| api.js | Centraliza las peticiones Fetch y propaga los errores HTTP. |

## Estado y flujo de navegación

App.jsx utiliza useState para controlar la navegación y los datos compartidos, sin React Router. Los componentes reciben información y callbacks mediante props.

| Estado | Responsabilidad |
| --- | --- |
| tags | Etiquetas disponibles |
| selectedTag | Filtro seleccionado; inicialmente Todos |
| links | Enlaces correspondientes al filtro |
| revision | Solicita una recarga de etiquetas y enlaces después de crear o editar |
| loading | Indica que se están consultando enlaces |
| loadError y tagError | Almacenan errores de carga |
| seeMoreID | Identificador del enlace en la vista de detalle |
| updateLinkID | Identificador del enlace en edición |
| createLinkForm | Indica si se muestra el formulario de creación |

```mermaid
flowchart TD
    L[Listado y filtros] --> D[Detalle del enlace]
    L --> C[Crear enlace]
    D --> E[Editar enlace]
    D -->|Volver o eliminar| L
    C -->|Guardar o volver| L
    E -->|Guardar o volver| L
```

Los efectos de App.jsx consultan las etiquetas y enlaces cuando cambian las dependencias correspondientes. Al crear o editar, se incrementa revision para recargar los datos manteniendo el filtro seleccionado. La limpieza de los efectos evita aplicar respuestas de consultas que ya no están activas.

Los votos y comentarios se actualizan en el estado local del detalle; los formularios utilizan inputs controlados.

## Integración con la API

Las llamadas están centralizadas en src/api/api.js, con URL configurable mediante VITE_API_URL (por defecto http://localhost:3000).

| Función | Método | Endpoint |
| --- | --- | --- |
| getTags() | GET | /app/tags |
| getLinks(id) | GET | /app/links o /app/links?id=<tagId> |
| getLinksDetails(id) | GET | /app/details/:id |
| createLink(title, url, description, tag) | POST | /api/create |
| updateLink(id, title, url, description) | PUT | /api/update/:id |
| deleteLink(id) | DELETE | /api/delete/:id |
| addComment(id, text) | PATCH | /api/comment/:id |
| addVote(id) | PATCH | /api/vote/:id |

Las operaciones con cuerpo envían JSON. Las funciones comprueban response.ok y relanzan los errores para que los componentes puedan manejarlos. Si cambia el puerto o dominio, configurar VITE_API_URL antes de compilar.

## Interfaz

Diseño minimalista y adaptable mediante CSS puro, sin librerías externas de estilos.

| Color | Código | Uso |
| --- | --- | --- |
| Celeste React | #61DAFB | Botones principales, filtros seleccionados y tarjetas |
| Gris oscuro | #20232A | Encabezado |
| Fondo claro | #F3F7FA | Fondo general |
| Celeste oscuro | #09617B | Enlaces |

La interfaz utiliza CSS Grid para las tarjetas, Flexbox para organizar controles, formularios con foco visible y ajustes para pantallas pequeñas.

## Instalación y ejecución local

### 1. Requisitos

- Node.js 24 recomendado, npm y Git.
- Backend [API-REST](https://github.com/victornuneez/API-REST) ejecutándose en el puerto 3000 con MongoDB disponible.

### 2. Clonar e instalar

```bash
git clone https://github.com/victornuneez/Frontend-React.git
cd Frontend-React/Frontend-React
npm ci
```

### 3. Ejecutar

```bash
npm run dev
```

Abrir http://localhost:5173 o la dirección indicada por Vite.

### 4. Compilación y análisis estático

```bash
npm run build
npm run preview
```

El build genera dist/ y preview permite servir el resultado localmente. Para revisar el código con ESLint:

```bash
npm run lint
```

## Comprobaciones manuales

Con el backend activo:

1. Crear un enlace y verificar que aparezca en el listado.
2. Filtrar por su etiqueta y comprobar la selección.
3. Consultar el detalle, votar y agregar un comentario.
4. Editar el enlace y comprobar que se conservan los filtros.
5. Eliminar el recurso de prueba.
6. Detener el backend y comprobar que se muestran avisos de carga fallida.

## Alcance y limitaciones

Proyecto académico con ejecución local y configuración de publicación web. Depende de API-REST y MongoDB, no incorpora autenticación ni un router externo. No incluye una suite de pruebas automatizadas ni se ha verificado un despliegue de producción.

## GitHub Pages

URL prevista: https://victornuneez.github.io/Frontend-React/ (disponible tras un despliegue exitoso).

El workflow `.github/workflows/pages.yml` instala Node.js 24, ejecuta `npm ci` y compila Vite con `--base /Frontend-React/` y `VITE_API_URL=https://linkvault-api-v1ok.onrender.com`. La compilación se comprueba en pull requests; la publicación se realiza desde main. Activar GitHub Actions en Settings > Pages antes de integrar el cambio.

La versión pública usa la misma API y base de datos de demostración que Frontend-VanillaJS. Los datos son compartidos; no introducir información personal. El servidor gratuito puede entrar en reposo y tardar alrededor de un minuto al iniciar. Las pruebas manuales siguen siendo necesarias.

## Autor

Victor Nuñez
