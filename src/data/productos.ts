// Catálogo con los modelos que CULTO publicó en Instagram como "Disponibles en Culto".
// Fotos y textos: sus propias publicaciones (dic 2026). Falta que confirmen precios y tallas.
// Para agregar un producto, copia un bloque, pon la foto en /public/productos/ y cambia los datos.
export type Producto = {
  slug: string;
  nombre: string;
  marca: 'Nike' | 'Adidas' | 'New Balance' | 'Osiris' | 'Otras';
  precio?: string; // ej. '$450.000'. Vacío = "Precio por chat"
  tallas?: string[]; // vacío = el cliente escribe su talla
  estado: 'disponible' | 'agotado';
  destacado?: boolean;
  acento: string; // color de la etiqueta de marca
  frase: string; // gancho corto, con su tono
  descripcion: string;
  foto: string;
  fotoAlt: string;
  ig: string; // publicación original
};

export const productos: Producto[] = [
  {
    slug: 'adidas-jellyfish', nombre: 'Adidas Jellyfish', marca: 'Adidas', estado: 'disponible', destacado: true, acento: '#2EC4E6',
    frase: 'Diseño que habla por sí solo.',
    descripcion: 'La silueta de Pharrell Williams para adidas, con detalles que resaltan y ese flow diferente que no pasa desapercibido. Una pieza para los que no siguen tendencias: las llevan. Disponible en varios colores.',
    foto: '/productos/adidas-jellyfish-caja.webp', fotoAlt: 'Adidas Jellyfish blanco con verde, morado y naranja sobre su caja negra de CULTO',
    ig: 'https://www.instagram.com/culto.sneakers/p/De2InlJlkHM/',
  },
  {
    slug: 'nike-shox', nombre: 'Nike Shox', marca: 'Nike', estado: 'disponible', destacado: true, acento: '#E94BA0',
    frase: 'Tecnología, actitud y puro flow.',
    descripcion: 'La silueta icónica de las columnas Shox, con detalles que destacan y una presencia que se siente desde el primer paso. Un clásico que sigue rompiendo esquemas.',
    foto: '/productos/nike-shox.webp', fotoAlt: 'Nike Shox negros en la mano, sobre piedras',
    ig: 'https://www.instagram.com/culto.sneakers/reel/DcRpCqFP6SQ/',
  },
  {
    slug: 'new-balance-1000', nombre: 'New Balance 1000', marca: 'New Balance', estado: 'disponible', destacado: true, acento: '#F5C518',
    frase: 'Running de archivo, presencia de hoy.',
    descripcion: 'Las New Balance 1000 en blanco y gris claro: una silueta de running de archivo con estética Y2K y capas técnicas.',
    foto: '/productos/new-balance-1000.webp', fotoAlt: 'New Balance 1000 blancos sostenidos sobre una calle de Bogotá',
    ig: 'https://www.instagram.com/culto.sneakers/reel/DcetDFoBjQY/',
  },
  {
    slug: 'osiris-d3', nombre: 'Osiris D3', marca: 'Osiris', estado: 'disponible', destacado: true, acento: '#E63B2E',
    frase: 'Volumen, actitud y puro flow.',
    descripcion: 'Las Osiris D3 llegan con esa silueta chunky que no necesita presentación. Detalles, presencia y una calidad que se siente desde el primer paso.',
    foto: '/productos/osiris-d3.webp', fotoAlt: 'Osiris D3 negros con suela gris jaspeada vistos desde el talón',
    ig: 'https://www.instagram.com/culto.sneakers/reel/DbwfsrYsnS9/',
  },
  {
    slug: 'adidas-jellyfish-blanco', nombre: 'Adidas Jellyfish Blanco', marca: 'Adidas', estado: 'disponible', acento: '#2EC4E6',
    frase: 'Para los que no siguen tendencias.',
    descripcion: 'La misma silueta de Pharrell en blanco, gris y negro. Más sobria, igual de llamativa.',
    foto: '/productos/adidas-jellyfish.webp', fotoAlt: 'Adidas Jellyfish blanco con franjas negras sobre un jardín',
    ig: 'https://www.instagram.com/culto.sneakers/reel/Dby1FUvOwP1/',
  },
];

export const marcas = ['Nike', 'Adidas', 'New Balance', 'Osiris', 'Otras'] as const;
