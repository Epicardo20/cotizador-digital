# Cotizador de Servicios Digitales

Herramienta interactiva con arquitectura modular (ES6 modules) para calcular el costo de proyectos web en tiempo real.

## Estructura

```
cotizador-digital/
├── index.html
├── public/
│   └── favicon.svg
└── src/
    ├── css/
    │   ├── variables.css   — Design tokens
    │   ├── reset.css       — Base / normalize
    │   ├── layout.css      — Estructura de página
    │   ├── components.css  — Cards, botones, modal, summary
    │   └── animations.css  — Keyframes y scroll reveal
    └── js/
        ├── data.js         — Catálogo de tipos, extras y plazos
        ├── calculator.js   — Lógica pura de cálculo (sin DOM)
        ├── ui.js           — Renderizado de componentes
        ├── animations.js   — IntersectionObserver + micro-animaciones
        └── main.js         — Estado, eventos y orquestación
```

## Tecnologías

- ES6 Modules nativos (`type="module"`)
- CSS custom properties (design tokens)
- Google Fonts: Syne + Outfit

## Cómo correrlo

```bash
# Necesita servidor HTTP por los módulos ES6
python -m http.server 3000
# o
npx serve .
```

## Arquitectura

El proyecto sigue el patrón **Separación de responsabilidades**:

| Módulo         | Responsabilidad                                  |
|----------------|--------------------------------------------------|
| `data.js`      | Datos estáticos — tipos, extras, plazos          |
| `calculator.js`| Lógica de negocio pura, sin efectos secundarios |
| `ui.js`        | Renderiza HTML a partir del estado               |
| `animations.js`| Micro-interacciones y scroll reveal              |
| `main.js`      | Estado global + eventos + orquestación           |

---
Desarrollado por [Jesus Ricardo Avila Cortes](https://portafolioricardo21.netlify.app/)
