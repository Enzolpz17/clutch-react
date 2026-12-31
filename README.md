

# CLUTCH - Tienda Gamer

CLUTCH es un proyecto de tienda online desarrollado con React como parte de la práctica integradora del curso Frontend Developer

La idea del proyecto es crear una tienda dedicada a productos gamer, donde los usuarios puedan explorar diferentes categorías, consultar información de los productos y realizar distintas acciones desde una interfaz sencilla y moderna.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- React
- Vite
- React Router DOM
- Git y GitHub
- API DummyJSON

## Funcionalidades

Actualmente, el proyecto cuenta con las siguientes funcionalidades:

- Página de inicio con presentación de la tienda.
- Navegación entre las diferentes secciones mediante React Router.
- Catálogo de notebooks conectado a una API pública.
- Sección de PCs armadas y periféricos.
- Filtros para navegar entre las categorías.
- Tarjetas de productos con información detallada.
- Sistema CRUD para agregar, consultar, editar y eliminar productos.
- Almacenamiento local de los productos mediante LocalStorage.
- Formulario de contacto con validaciones.
- Diseño adaptable a diferentes tamaños de pantalla.

## Estructura del proyecto

```text
src/
├── assets/
├── components/
│   ├── Header.jsx
│   └── ProductCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   └── Contact.jsx
├── services/
│   ├── productService.js
│   ├── peripheralProducts.js
│   └── pcProducts.js
├── styles/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Instalación y ejecución

Para ejecutar el proyecto localmente, primero es necesario clonar el repositorio:

```bash
git clone https://github.com/Enzolpz17/clutch-react.git
```

Ingresar a la carpeta del proyecto:

```bash
cd clutch-react
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Una vez iniciado, Vite mostrará la dirección local para abrir el proyecto en el navegador.

## API utilizada

Para obtener los productos de notebooks se utiliza DummyJSON, una API pública que permite trabajar con datos de prueba.

[https://dummyjson.com/](https://dummyjson.com/)

## Almacenamiento

Los productos agregados o modificados mediante el CRUD se guardan en LocalStorage. De esta manera, los cambios permanecen disponibles al actualizar la página.

Este almacenamiento funciona localmente en el navegador y no utiliza una base de datos externa.

## Sobre el proyecto

CLUTCH fue desarrollado con el objetivo de poner en práctica los conocimientos adquiridos durante el curso, especialmente el uso de componentes reutilizables, hooks, manejo de estados, consumo de APIs y navegación entre páginas.

El proyecto también permitió trabajar con Git y GitHub para organizar y registrar los avances durante el desarrollo.

**Autor:** Enzo

