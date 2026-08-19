# Biblioteca Musical

Aplicación web desarrollada con React para consultar álbumes y artistas mediante la API de TheAudioDB. Este proyecto corresponde a la evolución de la Biblioteca Musical desarrollada durante el módulo de React III, incorporando `styled-components` para la organización y reutilización de los estilos.

## Descripción

Biblioteca Musical permite buscar álbumes de diferentes artistas, consultar información detallada de cada álbum y agregar resultados a una biblioteca personal.

En esta etapa del proyecto se realizó una refactorización de los estilos CSS tradicionales para utilizar `styled-components`, manteniendo las funcionalidades desarrolladas anteriormente.

## Funcionalidades

- Búsqueda de álbumes por artista.
- Consumo de la API de TheAudioDB.
- Renderizado dinámico de resultados.
- Indicador de carga durante las peticiones.
- Manejo de errores y opción para reintentar la petición.
- Mensaje cuando no se encuentran resultados.
- Consulta de información detallada de cada álbum.
- Navegación entre vistas utilizando React Router.
- Agregar álbumes a una biblioteca personal.
- Prevención de registros duplicados en la biblioteca.
- Uso de componentes reutilizables.
- Estilos dinámicos mediante props.

## Refactorización con styled-components

Como parte de esta etapa de React III se reemplazaron los estilos CSS tradicionales por `styled-components`.

Se implementaron:

- `createGlobalStyle` para los estilos generales de la aplicación.
- `ThemeProvider` para proporcionar el tema a los componentes.
- Un archivo `theme.js` para centralizar valores reutilizables.
- Archivos `*.styles.js` independientes para cada componente.
- Props dinámicas para modificar estilos dependiendo de las condiciones del componente.
- Eliminación de los archivos CSS tradicionales.

## Tema

El proyecto cuenta con un tema centralizado que contiene valores reutilizables para:

- Colores.
- Tipografías.
- Espaciados.
- Bordes redondeados.

Esto permite mantener una apariencia consistente y facilita la modificación de los estilos de toda la aplicación.

## Componentes principales

### Header
Muestra el título y subtítulo de la aplicación.

### SearchBar
Permite introducir el nombre de un artista y realizar la búsqueda.

### SearchResults
Renderiza dinámicamente los álbumes encontrados mediante la API.

### Song
Representa cada álbum y permite consultar sus detalles o agregarlo a la biblioteca.

### Library
Muestra los álbumes agregados por el usuario a su biblioteca personal.

### SongDetail
Presenta información detallada del álbum seleccionado, incluyendo portada, artista, año, género, estilo, país y descripción.

## Hooks

El proyecto utiliza un hook personalizado:

- `useFetch`: encargado de realizar peticiones a la API y manejar los estados de carga, error y datos.

## Tecnologías utilizadas

- React
- JavaScript
- React Router
- styled-components
- TheAudioDB API
- HTML5
- CSS
- Create React App
- Git
- GitHub

## Estructura del proyecto

```text
src/
├── components/
│   ├── Header/
│   │   ├── Header.js
│   │   └── Header.styles.js
│   ├── Library/
│   │   ├── Library.js
│   │   └── Library.styles.js
│   ├── SearchBar/
│   │   ├── SearchBar.js
│   │   └── SearchBar.styles.js
│   ├── SearchResults/
│   │   ├── SearchResults.js
│   │   └── SearchResults.styles.js
│   ├── Song/
│   │   ├── Song.js
│   │   └── Song.styles.js
│   └── SongDetail/
│       ├── SongDetail.js
│       └── SongDetail.styles.js
│
├── hooks/
│   └── useFetch.js
│
├── styles/
│   ├── GlobalStyles.js
│   └── theme.js
│
├── App.js
└── index.js
