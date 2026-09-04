# 🎬 Catálogo de Películas y Series - Consumo de JSON con Async/Await

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Status](https://img.shields.io/badge/Estado-Completado-brightgreen?style=for-the-badge)

**trabajo-de-js** es una aplicación web interactiva que consume asíncronamente un archivo JSON local (`datos.json`) con información de películas y series de televisión mediante la API Fetch de JavaScript. Presenta un catálogo estructurado en tarjetas dinámicas con retroalimentación visual de carga y manejo de errores.

---

## 📑 Tabla de Contenidos
- [✨ Características Principales](#-características-principales)
- [🛠️ Tecnologías Utilizadas](#️-tecnologías-utilizadas)
- [📂 Estructura del Proyecto](#-estructura-del-proyecto)
- [🚀 Instalación y Uso](#-instalación-y-uso)
- [💡 Descripción Técnica](#-descripción-técnica)
- [👤 Autoría](#-autoría)

---

## ✨ Características Principales

- ⚡ **Consumo Asíncrono de Datos (`async/await`)**: Carga dinámica del catálogo desde `datos.json` al presionar un botón.
- 🎨 **Tarjetas Interactivas (Grid System)**: Renderizado dinámico de títulos, descripciones, categorías y portadas mediante manipulación directa del DOM.
- ⏳ **Estados de Carga y Errores**: Deshabilitación temporal de botones, indicador de estado ("Cargando...") y captura de excepciones (`try...catch`) con mensajes claros en pantalla.
- 📱 **Diseño Adaptativo**: Estilos responsivos con sombras, animaciones hover y bordes redondeados.

---

## 🛠️ Tecnologías Utilizadas

- **JavaScript ES6+**: `fetch()`, `async/await`, `DOMContentLoaded`, manipulación de elementos del DOM (`createElement`, `appendChild`).
- **HTML5**: Estructura limpia y semántica.
- **CSS3**: Layouts Flexbox/Grid, animaciones y diseño adaptativo.
- **JSON**: Estructura de datos para películas y series.

---

## 📂 Estructura del Proyecto

```file-tree
actividad/
├── index.html          # Estructura del catálogo y contenedores dinámicos
├── main.js             # Lógica asíncrona (Fetch API, manipulación del DOM y eventos)
├── styles.css          # Estilos visuales de las tarjetas, botones y estado
├── datos.json          # Archivo de datos estructurados (Películas y Series)
└── README.md           # Documentación oficial del repositorio
```

---

## 🚀 Instalación y Uso

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/CastroMariaJ/trabajo-de-js.git
   ```

2. **Ejecución local**:
   - Para evitar restricciones CORS al consultar archivos locales `fetch('./datos.json')`, abre la carpeta en **VS Code** y ejecuta el proyecto utilizando la extensión **Live Server** (o cualquier servidor HTTP local como `npx serve`).
   - Presiona el botón **Cargar Películas y Series** para iniciar la petición asíncrona y visualizar el catálogo.

---

## 💡 Descripción Técnica

```javascript
// Ejemplo del flujo de carga asíncrona implementado
async function cargarContenido() {
    try {
        const respuesta = await fetch('./datos.json');
        const contenido = await respuesta.json();
        // Renderizado de tarjetas en el DOM...
    } catch (error) {
        // Manejo centralizado de errores visuales
    }
}
```

---

## 👤 Autoría

Desarrollado por **María Castro** ([@CastroMariaJ](https://github.com/CastroMariaJ)).
