// data.js — Catálogo de tipos, extras y plazos

export const PROJECT_TYPES = [
  { id: 'landing',    name: 'Landing Page',   emoji: '🚀', price: 8000,  desc: 'Página de aterrizaje' },
  { id: 'webapp',     name: 'App Web',        emoji: '💻', price: 22000, desc: 'Aplicación completa' },
  { id: 'ecommerce',  name: 'E-commerce',     emoji: '🛒', price: 35000, desc: 'Tienda online' },
  { id: 'dashboard',  name: 'Dashboard BI',   emoji: '📊', price: 28000, desc: 'Panel de métricas' },
  { id: 'api',        name: 'API / Backend',  emoji: '⚙️', price: 18000, desc: 'Servicios REST' },
];

export const EXTRAS = [
  { id: 'auth',      name: 'Autenticación / Roles', sub: 'Login, registro, permisos',        price: 5000  },
  { id: 'payments',  name: 'Pagos en línea',         sub: 'Stripe, Conekta, PayPal',          price: 7000  },
  { id: 'notifs',    name: 'Notificaciones',          sub: 'Email, push, SMS',                 price: 4000  },
  { id: 'reports',   name: 'Reportes / Exportar',     sub: 'PDF, Excel, gráficas',             price: 6000  },
  { id: 'ai',        name: 'Integración IA',          sub: 'Chatbot, análisis automático',     price: 9000  },
  { id: 'pwa',       name: 'PWA / Móvil',             sub: 'Instalable desde el navegador',   price: 3500  },
  { id: 'seo',       name: 'SEO técnico',             sub: 'Meta tags, sitemap, velocidad',   price: 3000  },
  { id: 'i18n',      name: 'Multilenguaje',           sub: 'i18n con cambio dinámico',        price: 4500  },
];

export const DEADLINES = [
  { id: 'urgent',  label: '2 semanas', sublabel: 'Urgente',  multiplier: 1.20 },
  { id: 'normal',  label: '1 mes',     sublabel: 'Normal',   multiplier: 1.00 },
  { id: 'relaxed', label: '2 meses',   sublabel: 'Relajado', multiplier: 0.90 },
  { id: 'long',    label: '3+ meses',  sublabel: 'Largo',    multiplier: 0.85 },
];
