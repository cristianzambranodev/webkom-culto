// Configuración central del sitio. Edita aquí antes de publicar en el dominio definitivo.
export const site = {
  /** Catálogo del panel de Webkom. Vacío = usa la lista de src/data/productos.ts. También se puede dar con la variable PANEL_API. */
  panelApi: '',
  name: 'CULTO®',
  url: 'https://culto.webkomagency.com',
  /** true mientras el sitio vive en el subdominio temporal: evita que Google lo indexe. */
  temporal: true,
  /** true muestra la franja de "vista previa" y las marcas de contenido provisional. */
  preview: false,
  /** Número de WhatsApp en formato internacional sin "+" (ej. 573001234567). PENDIENTE: pedírselo a CULTO. */
  whatsapp: '',
  /** Canal que se usa mientras no haya número de WhatsApp. */
  contactFallback: { label: 'DM de Instagram', href: 'https://ig.me/m/culto.sneakers' },
  instagram: 'https://www.instagram.com/culto.sneakers/',
  threads: 'https://www.threads.net/@culto.sneakers',
  city: 'Bogotá',
};
