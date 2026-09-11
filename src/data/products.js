const ironProductDetails = {
  availableColors: ["Blanco", "Negro", "Plata"],
  maxLength: "2,6 m"
};

export const products = [

/* ======================
RIELES
====================== */

{
  name: "Riel para cortina americano",
  category: "rieles",
  image: "/images/products/rieles/riel_americano.jpg",
  visible: false,
  featured: false,
  colors: [],
  sizes: ["1 m", "1.2 m", "1.4 m", "1.6 m", "1.8 m", "2 m", "2.2 m", "2.4 m", "2.6 m", "2.8 m", "3 m", "3.2 m", "3.4 m", "3.6 m", "3.8 m", "4 m"],
  dimensions: null,
  description: ["Sistema de riel tipo americano", "Disponible de 1 a 4 metros"]
},

{
  name: "Riel Europeo Estándar",
  category: "rieles",
  image: "/images/products/rieles/riel_europeo_blanco.jpeg",
  imageAlt: "Riel europeo estándar blanco para cortinas",
  seoTitle: "Riel Europeo Estándar para Cortinas | RomaCORT",
  seoDescription: "Riel europeo estándar para cortinas, disponible en distintas medidas. Consultá opciones y venta mayorista en RomaCORT.",
  intro: "El Riel Europeo Estándar es un sistema para cortinas disponible en medidas de 1 a 4 metros, con opciones cada 20 cm. Incluye bastón y RomaCORT lo ofrece con venta mayorista para comercios, instaladores y revendedores.",
  featured: true,
  media: [
    { type: "image", src: "/images/products/rieles/riel_europeo_blanco.jpeg", alt: "Riel europeo estándar blanco para cortinas" },
    { type: "image", src: "/images/products/rieles/riel_europeo_blanco2.jpeg", alt: "Perfil de riel europeo estándar blanco para cortinas" },
    { type: "image", src: "/images/products/rieles/riel_europeo_blanco3.jpeg", alt: "Detalle lateral del riel europeo estándar blanco para cortinas" },
    { type: "image", src: "/images/products/rieles/riel_europeo_blanco4.jpeg", alt: "Primer plano del riel europeo estándar blanco para cortinas" },
    { type: "image", src: "/images/products/rieles/riel_europeo_correderas_blanco.jpeg", alt: "Correderas blancas para riel europeo estándar de cortinas" },
    { type: "image", src: "/images/products/rieles/riel_europeo_correderas_blanco2.jpeg", alt: "Accesorios blancos para riel europeo estándar de cortinas" }
  ],
  colors: [],
  sizes: ["1 m", "1.2 m", "1.4 m", "1.6 m", "1.8 m", "2 m", "2.2 m", "2.4 m", "2.6 m", "2.8 m", "3 m", "3.2 m", "3.4 m", "3.6 m", "3.8 m", "4 m"],
  dimensions: null,
  description: ["Sistema de riel tipo europeo", "Disponible de 1 a 4 metros de a 20 cm", "Incluye bastón"]
},

{
  name: "Riel Europeo Reforzado",
  category: "rieles",
  image: "/images/products/rieles/riel_europeo_reforzado.jpeg",
  imageAlt: "Riel europeo reforzado blanco para cortinas",
  seoTitle: "Riel Europeo Reforzado para Cortinas | RomaCORT",
  seoDescription: "Riel europeo reforzado para cortinas. Conocé medidas, características y opciones de venta mayorista de RomaCORT.",
  intro: "El Riel Europeo Reforzado es un riel para cortinas disponible en medidas de 1 a 4 metros, con opciones cada 20 cm. Incluye corredera giratoria, se ofrece con o sin bastón y está disponible para venta mayorista.",
  featured: true,
  media: [
    { type: "image", src: "/images/products/rieles/riel_europeo_reforzado.jpeg", alt: "Riel europeo reforzado blanco para cortinas" },
    { type: "image", src: "/images/products/rieles/riel_europeo_reforzado_correderas.jpeg", alt: "Correderas para riel europeo reforzado de cortinas" },
    { type: "image", src: "/images/products/rieles/riel_europeo_reforzado_correderas2.jpeg", alt: "Detalle de accesorios para riel europeo reforzado de cortinas" }
  ],
  colors: [],
  sizes: ["1 m", "1.2 m", "1.4 m", "1.6 m", "1.8 m", "2 m", "2.2 m", "2.4 m", "2.6 m", "2.8 m", "3 m", "3.2 m", "3.4 m", "3.6 m", "3.8 m", "4 m"],
  dimensions: null,
  description: ["Modelo reforzado", "Incluye corredera giratoria", "Disponible de 1 a 4 metros de a 20 cm", "Con o sin bastón"]
},

{
  name: "Bastón para riel tipo europeo",
  category: "rieles",
  image: "/images/products/rieles/baston_riel.jpg",
  featured: false,
  colors: [],
  sizes: [],
  dimensions: null,
  description: ["Compatible con rieles europeos"]
},

{
  name: "Corredera plástica con cruce",
  category: "rieles",
  image: "/images/products/rieles/corredera_cruce.jpg",
  featured: false,
  colors: [],
  sizes: [],
  dimensions: null,
  description: ["Corredera plástica con sistema de cruce"]
},

{
  name: "Ángulo para riel reforzado",
  category: "rieles",
  image: "/images/products/soportes/rieles/soporte-riel-reforzado.jpg",
  featured: false,
  colors: [],
  sizes: [],
  dimensions: null,
  description: []
},

{
  name: "Ángulo de riel común corto",
  category: "rieles",
  image: "/images/products/soportes/rieles/soporte_angulo_corto_comun.jpg",
  featured: false,
  colors: [],
  sizes: [],
  dimensions: null,
  description: []
},

{
  name: "Ángulo de riel común largo",
  category: "rieles",
  image: "/images/products/soportes/rieles/soporte_angulo_largo_comun.jpg",
  featured: false,
  colors: [],
  sizes: [],
  dimensions: null,
  description: []
},

{
  name: "Repuestos para riel tipo americano",
  category: "rieles",
  image: "https://placehold.co/600x400",
  visible: false,
  featured: false,
  colors: [],
  sizes: [],
  dimensions: null,
  description: ["Compatible con rieles tipo americano"]
},

/* ======================
BARRALES
====================== */

{
  name: "Barral de hierro 7/8",
  category: "barrales",
  image: "/images/products/soportes/hierro/hierro-7octavos-kit.jpg",
  featured: false,
  colors: [],
  ...ironProductDetails,
  sizes: [],
  dimensions: null,
  description: ["Barral y soportes para cortinado de interior"]
},

{
  name: "Terminal para barral de hierro 7/8",
  category: "barrales",
  image: "/images/products/soportes/hierro/terminal-hierro-7octavos.jpg",
  featured: false,
  colors: [],
  availableColors: ironProductDetails.availableColors,
  sizes: [],
  dimensions: null,
  description: ["Terminal para el sistema de barral de hierro 7/8"]
},

{
  name: "Argolla de hierro",
  category: "barrales",
  image: "/images/products/soportes/hierro/argolla-hierro.jpg",
  featured: false,
  colors: [],
  availableColors: ironProductDetails.availableColors,
  sizes: [],
  dimensions: null,
  description: ["Argolla para barral de hierro"]
},

{
  name: "Soporte de hierro para pared",
  category: "barrales",
  image: "/images/products/soportes/hierro/soporte-hierro-simple.jpg",
  featured: false,
  colors: [],
  availableColors: ironProductDetails.availableColors,
  sizes: [],
  dimensions: null,
  description: ["Soporte para instalar barrales de hierro 7/8 en pared"]
},

{
  name: "Soporte de hierro para techo",
  category: "barrales",
  image: "/images/products/soportes/hierro/soporte-hierro-techo.jpeg",
  featured: false,
  colors: [],
  availableColors: ironProductDetails.availableColors,
  sizes: [],
  dimensions: null,
  description: ["Soporte para instalar barrales de hierro 7/8 desde el techo"]
},

{
  name: "Soporte doble para barral 7/8",
  category: "barrales",
  image: "/images/products/soportes/hierro/soporte-doble-barral-7-octavos.jpg",
  featured: false,
  colors: [],
  availableColors: ironProductDetails.availableColors,
  sizes: [],
  dimensions: null,
  description: ["Soporte doble para barral de hierro"]
},

{
  name: "Accesorios para barral de hierro 7/8",
  category: "barrales",
  image: "/images/products/soportes/hierro/hierro-variado.jpg",
  featured: false,
  colors: [],
  availableColors: ironProductDetails.availableColors,
  sizes: [],
  dimensions: null,
  description: ["Imagen de referencia con accesorios variados"]
},

{
  name: "Barral de madera liso",
  category: "barrales",
  image: "/images/products/madera/barral-madera.jpg",
  featured: false,
  colors: [{ name: "mara", image: "https://placehold.co/600x400" }],
  sizes: ["1.3 m", "1.5 m", "1.7 m", "1.9 m", "2.1 m", "2.3 m", "2.5 m", "2.7 m", "3 m"],
  dimensions: { diameters: ["14 mm", "22 mm", "34 mm"] },
  description: ["Barral de madera liso", "Terminación color mara"]
},

{
  name: "Soportes de madera para barrales",
  category: "barrales",
  image: "/images/products/soportes/madera/soporte_colonial_abierto_22mm.jpg",
  featured: false,
  colors: [],
  sizes: ["14 mm", "22 mm", "34 mm"],
  includes: ["Tornillo", "Tarugo"],
  variants: [
    { id: "colonial-abierto-simple", label: "Colonial abierto simple", group: "Coloniales", image: "/images/products/soportes/madera/soporte_colonial_abierto_22mm.jpg" },
    { id: "colonial-abierto-doble", label: "Colonial abierto doble", group: "Coloniales", image: "/images/products/soportes/madera/soporte_doble_colonial_abierto_22mm.jpg" },
    { id: "colonial-cerrado-simple", label: "Colonial cerrado simple", group: "Coloniales", image: "/images/products/soportes/madera/soporte_colonial_cerrado_22mm.jpg" },
    { id: "colonial-cerrado-doble", label: "Colonial cerrado doble", group: "Coloniales", image: "/images/products/soportes/madera/soporte_doble_colonial_cerrado_22mm.jpg" },
    { id: "terminal-colonial", label: "Terminal colonial", group: "Otros modelos", image: "/images/products/soportes/madera/terminal_22mm.jpg" },
    { id: "soporte-comun-simple", label: "Soporte común simple", group: "Otros modelos", image: "/images/products/soportes/madera/soportes-madera-variado.jpg", referenceImage: true },
    { id: "soporte-comun-doble", label: "Soporte común doble", group: "Otros modelos", image: "/images/products/soportes/madera/soporte_doble_comun_22mm.jpg" },
    { id: "argolla-madera", label: "Argolla de madera con gancho metálico", group: "Otros modelos", image: "/images/products/soportes/madera/soportes-madera-variado.jpg", referenceImage: true }
  ],
  dimensions: null,
  description: ["Soportes y terminales para barrales de madera", "Incluye tornillo y tarugo"]
},

/* ======================
BAÑO
====================== */

{
  name: "Barral extensible de aluminio estriado",
  category: "baño",
  image: "/images/products/soportes/baño/extensible_estriado.jpg",
  featured: false,
  colors: [
    { name: "plata", image: "/images/products/rieles/extensible_pulido.jpg" },
    { name: "oro", image: "https://placehold.co/600x400" },
    { name: "blanco", image: "/images/products/rieles/extensible_lujo_blanco.jpg" }
  ],
  sizes: ["hasta 2 m", "hasta 2.5 m"],
  dimensions: null,
  description: ["Diseño estriado", "Extensible", "Ideal para cortinas livianas y medianas"]
},

{
  name: "Barral extensible de aluminio fino",
  category: "baño",
  image: "/images/products/soportes/baño/extensible-fino.jpg",
  featured: false,
  colors: [
    { name: "oro", image: "https://placehold.co/600x400" },
    { name: "plata", image: "/images/products/rieles/extensible_pulido.jpg" }
  ],
  sizes: ["hasta 2 m"],
  dimensions: null,
  description: ["Diseño fino", "Extensible"]
},

{
  name: "Barral extensible aluminio lujo liso",
  category: "baño",
  image: "/images/products/soportes/baño/extensible-lujo.jpg",
  featured: false,
  colors: [{ name: "blanco", image: "/images/products/soportes/baño/extensible-lujo.jpg" }],
  sizes: ["hasta 2.5 m"],
  dimensions: null,
  description: ["Modelo grueso", "Mayor resistencia"]
},

{
  name: "Soporte para caño curvo",
  category: "baño",
  image: "/images/products/soportes/baño/soporte_cano_curvo_blanco.jpg",
  featured: false,
  colors: [
    { name: "pintado", image: "/images/products/soportes/baño/soporte_cano_curvo_blanco.jpg" },
    { name: "pulido", image: "https://placehold.co/600x400" }
  ],
  sizes: [],
  dimensions: null,
  description: ["Compatible con caños curvos"]
},

{
  name: "Soporte para caño curvo con prolongador",
  category: "baño",
  image: "/images/products/soportes/baño/soporte_cano_curvo_prolongador_blanco.jpg",
  featured: false,
  colors: [
    { name: "pintado", image: "/images/products/soportes/baño/soporte_cano_curvo_prolongador_blanco.jpg" },
    { name: "pulido", image: "https://placehold.co/600x400" }
  ],
  sizes: [],
  dimensions: null,
  description: ["Incluye prolongador", "Compatible con caños curvos"]
},

{
  name: "Protector para cortina de baño",
  category: "baño",
  image: "/images/products/protectores/protector_70mc_blanco.jpg",
  featured: false,
  media: [
    { type: "image", src: "/images/products/protectores/protector_70mc_blanco.jpg", alt: "Protector para cortina de baño de 70 micrones, color blanco" },
    { type: "image", src: "/images/products/protectores/protector_70mc_beige.jpg", alt: "Protector para cortina de baño de 70 micrones, color beige" },
    { type: "image", src: "/images/products/protectores/protector_70mc_transp.jpg", alt: "Protector para cortina de baño de 70 micrones, cristal" },
    { type: "image", src: "/images/products/protectores/protector-70mc-negro.jpg", alt: "Protector para cortina de baño de 70 micrones, color negro" }
  ],
  colors: [
    { name: "blanco", image: "/images/products/protectores/protector_70mc_blanco.jpg" },
    { name: "beige", image: "/images/products/protectores/protector_70mc_beige.jpg" },
    { name: "cristal", image: "/images/products/protectores/protector_70mc_transp.jpg" },
    { name: "negro", image: "/images/products/protectores/protector-70mc-negro.jpg" }
  ],
  sizes: ["1.8 x 1.8 m"],
  dimensions: null,
  description: ["Tela plástica lisa gofrada", "Disponible en 50, 70 y 100 micrones", "100% calidad premium", "Cabezal reforzado con proceso antiestático y antihongo"]
},

{
  name: "Cortina doble línea premium - Venecita",
  category: "baño",
  image: "/images/products/cortinas/cortina_premium_venecita_gris.jpg",
  featured: false,
  colors: [
    { name: "gris", image: "/images/products/cortinas/cortina_premium_venecita_gris.jpg" },
    { name: "acqua", image: "/images/products/cortinas/cortina_premium_venecita_acqua.jpg" },
    { name: "celeste", image: "/images/products/cortinas/cortina_premium_venecita_celeste.jpg" },
    { name: "lila", image: "/images/products/cortinas/cortina_premium_venecita_lila.jpg" },
    { name: "marron", image: "/images/products/cortinas/cortina_premium_venecita_marron.jpg" },
    { name: "rosa", image: "/images/products/cortinas/cortina_premium_venecita_rosa.jpg" }
  ],
  sizes: ["1.8 x 1.8 m"],
  dimensions: null,
  description: ["Tela gofrada con cabezal reforzado y ojalillos inoxidables", "Incluye ganchos cadena"]
},

{
  name: "Cortina doble línea premium - Hojas",
  category: "baño",
  image: "/images/products/cortinas/cortina_premium_hojas_verde.jpg",
  featured: false,
  colors: [
    { name: "verde", image: "/images/products/cortinas/cortina_premium_hojas_verde.jpg" },
    { name: "azul", image: "/images/products/cortinas/cortina_premium_hojas_azul.jpg" },
    { name: "gris", image: "/images/products/cortinas/cortina_premium_hojas_gris.jpg" },
    { name: "marron", image: "/images/products/cortinas/cortina_premium_hojas_marron.jpg" },
    { name: "rosa", image: "/images/products/cortinas/cortina_premium_hojas_rosa.jpg" },
    { name: "violeta", image: "/images/products/cortinas/cortina_premium_hojas_violeta.jpg" }
  ],
  sizes: ["1.8 x 1.8 m"],
  dimensions: null,
  description: ["Tela gofrada con cabezal reforzado y ojalillos inoxidables", "Incluye ganchos cadena"]
},

{
  name: "Cortina doble línea premium - Rayas",
  category: "baño",
  image: "/images/products/cortinas/cortina_premium_rayas_rojo.jpg",
  featured: false,
  colors: [
    { name: "rojo", image: "/images/products/cortinas/cortina_premium_rayas_rojo.jpg" },
    { name: "acqua", image: "/images/products/cortinas/cortina_premium_rayas_acqua.jpg" },
    { name: "fucsia", image: "/images/products/cortinas/cortina_premium_rayas_fucsia.jpg" },
    { name: "lila", image: "/images/products/cortinas/cortina_premium_rayas_lila.jpg" }
  ],
  sizes: ["1.8 x 1.8 m"],
  dimensions: null,
  description: ["Tela gofrada con cabezal reforzado", "Incluye ganchos cadena"]
},

{
  name: "Cortina doble línea premium - Cactus",
  category: "baño",
  image: "/images/products/cortinas/cortina_premium_cactus_verde.jpg",
  featured: false,
  colors: [
    { name: "verde", image: "/images/products/cortinas/cortina_premium_cactus_verde.jpg" },
    { name: "azul", image: "/images/products/cortinas/cortina_premium_cactus_azul.jpg" },
    { name: "beige", image: "/images/products/cortinas/cortina_premium_cactus_beige.jpg" },
    { name: "fucsia", image: "/images/products/cortinas/cortina_premium_cactus_fucsia.jpg" },
    { name: "lila", image: "/images/products/cortinas/cortina_premium_cactus_lila.jpg" },
    { name: "rojo", image: "/images/products/cortinas/cortina_premium_cactus_rojo.jpg" }
  ],
  sizes: ["1.8 x 1.8 m"],
  dimensions: null,
  description: ["Tela gofrada con cabezal reforzado", "Incluye ganchos cadena"]
},

{
  name: "Cortina doble línea premium - Mandalas",
  category: "baño",
  image: "/images/products/cortinas/cortina_premium_mandalas_rojo.jpg",
  featured: false,
  colors: [
    { name: "rojo", image: "/images/products/cortinas/cortina_premium_mandalas_rojo.jpg" },
    { name: "acqua", image: "/images/products/cortinas/cortina_premium_mandalas_acqua.jpg" },
    { name: "azul", image: "/images/products/cortinas/cortina_premium_mandalas_azul.jpg" },
    { name: "fucsia", image: "/images/products/cortinas/cortina_premium_mandalas_fucsia.jpg" },
    { name: "naranja", image: "/images/products/cortinas/cortina_premium_mandalas_naranja.jpg" }
  ],
  sizes: ["1.8 x 1.8 m"],
  dimensions: null,
  description: ["Tela gofrada con cabezal reforzado", "Incluye ganchos cadena"]
},

{
  name: "Alfombra piedra XL",
  category: "baño",
  image: "/images/products/alfombras/alfombra_piedra_xl_pleno_blanco.jpg",
  featured: false,
  media: [
    { type: "image", src: "/images/products/alfombras/alfombra_piedra_xl_pleno_blanco.jpg", alt: "Alfombra piedra XL, color blanco" },
    { type: "image", src: "/images/products/alfombras/alfombra_piedra_xl_pleno_beige.jpg", alt: "Alfombra piedra XL, color beige" },
    { type: "image", src: "/images/products/alfombras/alfombra_piedra_xl_pleno_negro.jpg", alt: "Alfombra piedra XL, color negro" },
    { type: "image", src: "/images/products/alfombras/alfombra_piedra_xl_taslucido_azul.jpg", alt: "Alfombra piedra XL translúcida, color azul" },
    { type: "image", src: "/images/products/alfombras/alfombra_piedra_xl_taslucido_cristal.jpg", alt: "Alfombra piedra XL translúcida, cristal" },
    { type: "image", src: "/images/products/alfombras/alfombra_piedra_fume.jpg", alt: "Alfombra piedra XL, color fumé" }
  ],
  colors: [
    { name: "blanco", image: "/images/products/alfombras/alfombra_piedra_xl_pleno_blanco.jpg" },
    { name: "beige", image: "/images/products/alfombras/alfombra_piedra_xl_pleno_beige.jpg" },
    { name: "negro", image: "/images/products/alfombras/alfombra_piedra_xl_pleno_negro.jpg" },
    { name: "azul", image: "/images/products/alfombras/alfombra_piedra_xl_taslucido_azul.jpg" },
    { name: "cristal", image: "/images/products/alfombras/alfombra_piedra_xl_taslucido_cristal.jpg" },
    { name: "fumé", image: "/images/products/alfombras/alfombra_piedra_fume.jpg" }
  ],
  sizes: ["40 x 75 cm"],
  dimensions: null,
  description: ["100% PVC", "Antideslizante con ventosas", "Disponible en colores plenos y translúcidos"]
},

{
  name: "Alfombra piedra mediana",
  category: "baño",
  image: "/images/products/alfombras/alfombra_piedra_md_pleno_blanco.jpg",
  featured: false,
  colors: [
    { name: "blanco", image: "/images/products/alfombras/alfombra_piedra_md_pleno_blanco.jpg" },
    { name: "beige", image: "/images/products/alfombras/alfombra_piedra_md_pleno_beige.jpg" },
    { name: "negro", image: "/images/products/alfombras/alfombra_piedra_md_pleno_negro.jpg" },
    { name: "azul", image: "/images/products/alfombras/alfombra_piedra_md_taslucido_azul.jpg" },
    { name: "cristal", image: "/images/products/alfombras/alfombra_piedra_md_taslucido_cristal.jpg" }
  ],
  sizes: ["40 x 60 cm"],
  dimensions: null,
  description: ["100% PVC", "Antideslizante con ventosas"]
},

{
  name: "Alfombra Shaggy",
  category: "baño",
  image: "/images/products/alfombras/alfombra_shaggy_gris.jpg",
  featured: false,
  colors: [
    { name: "gris", image: "/images/products/alfombras/alfombra_shaggy_gris.jpg" },
    { name: "beige", image: "/images/products/alfombras/alfombra_shaggy_beige.jpg" },
    { name: "blanco", image: "/images/products/alfombras/alfombra_shaggy_blanco.jpg" },
    { name: "negro", image: "/images/products/alfombras/alfombra_shaggy_negro.jpg" },
    { name: "rojo", image: "/images/products/alfombras/alfombra_shaggy_rojo.jpg" },
    { name: "celeste", image: "/images/products/alfombras/alfombra_shaggy_celeste.jpg" },
    { name: "acqua", image: "/images/products/alfombras/alfombra_shaggy_acqua.jpg" },
    { name: "fucsia", image: "/images/products/alfombras/alfombra_shaggy_fucsia.jpg" },
    { name: "marron", image: "/images/products/alfombras/alfombra_shaggy_marron.jpg" },
    { name: "crema", image: "/images/products/alfombras/alfombra_shaggy_crema.jpg" },
    { name: "azul", image: "/images/products/alfombras/alfombra_shaggy_azul.jpg" }
  ],
  sizes: [],
  dimensions: null,
  description: ["Textura suave", "Varios colores"]
},

/* ======================
ORGANIZADORES
====================== */

{
  name: "Repisas organizadoras",
  category: "organizadores",
  image: "/images/products/repisas/Repisa-Simple-gris.jpg",
  featured: false,
  colors: [],
  availableColors: ["Gris", "Blanco"],
  sizes: ["Chico", "Grande"],
  models: ["Simple", "Doble", "Triple"],
  variants: [
    { size: "Chico", model: "Simple", image: "/images/products/repisas/Repisa-Simple-gris.jpg" },
    { size: "Chico", model: "Doble", image: "/images/products/repisas/Repisa-Doble-gris.jpg" },
    { size: "Chico", model: "Triple", image: "/images/products/repisas/Repisa-Triple-gris.jpg" },
    { size: "Grande", model: "Simple", image: "/images/products/repisas/Repisa-Simple-gris.jpg" },
    { size: "Grande", model: "Doble", image: "/images/products/repisas/Repisa-Doble-gris.jpg" },
    { size: "Grande", model: "Triple", image: "/images/products/repisas/Repisa-Triple-gris.jpg" }
  ],
  dimensions: null,
  description: ["Modelos simple, doble y triple", "Disponible en gris y blanco"]
},

{
  name: "Esquineros organizadores",
  category: "organizadores",
  image: "/images/products/esquineros/Esquinero-Chico-Simple-gris.jpg",
  featured: false,
  colors: [],
  availableColors: ["Gris", "Blanco"],
  sizes: ["Chico", "Grande"],
  models: ["Simple", "2 estantes", "3 estantes"],
  variants: [
    { size: "Chico", model: "Simple", image: "/images/products/esquineros/Esquinero-Chico-Simple-gris.jpg" },
    { size: "Chico", model: "2 estantes", image: "/images/products/esquineros/Esquinero-Chico-Doble-gris.jpg" },
    { size: "Chico", model: "3 estantes", image: "/images/products/esquineros/Esquinero-Chico-Triple-gris.jpg" },
    { size: "Grande", model: "Simple", image: "/images/products/esquineros/Esquinero-Chico-Simple-gris.jpg" },
    { size: "Grande", model: "2 estantes", image: "/images/products/esquineros/Esquinero-Chico-Doble-gris.jpg" },
    { size: "Grande", model: "3 estantes", image: "/images/products/esquineros/Esquinero-Chico-Triple-gris.jpg" }
  ],
  dimensions: null,
  description: ["Modelos simple, de 2 y de 3 estantes", "Disponible en gris y blanco"]
},

{
  name: "Organizadores para ducha",
  category: "organizadores",
  image: "/images/products/organizadores/organizador-simple-gris.jpg",
  featured: false,
  colors: [],
  availableColors: ["Gris", "Blanco"],
  sizes: ["Chico", "Grande"],
  models: ["Simple", "Doble", "Doble con jabonera"],
  variants: [
    { size: "Chico", model: "Simple", image: "/images/products/organizadores/organizador-simple-gris.jpg" },
    { size: "Chico", model: "Doble", image: "/images/products/organizadores/organizador-doble-gris.jpg" },
    { size: "Chico", model: "Doble con jabonera", image: "/images/products/organizadores/organizador-doble-con-jabonera-gris.jpg" },
    { size: "Grande", model: "Simple", image: "/images/products/organizadores/organizador-simple-gris.jpg" },
    { size: "Grande", model: "Doble", image: "/images/products/organizadores/organizador-doble-gris.jpg" },
    { size: "Grande", model: "Doble con jabonera", image: "/images/products/organizadores/organizador-doble-con-jabonera-gris.jpg" }
  ],
  dimensions: null,
  description: ["Modelos simple, doble y doble con jabonera", "Disponible en gris y blanco"]
},

/* ======================
HOGAR
====================== */

{
  name: "Tender de pie línea premium",
  category: "hogar",
  image: "/images/products/tendederos/tendedero_alas_canio.jpg",
  featured: false,
  colors: [],
  sizes: ["10 varillas"],
  dimensions: null,
  description: ["Disponible con alas y sin alas", "Estructura resistente"]
},

{
  name: "Tender de pie línea económica",
  category: "hogar",
  image: "/images/products/tendederos/tendedero_simple.jpg",
  featured: false,
  colors: [],
  sizes: ["7 varillas"],
  dimensions: null,
  description: ["Disponible con alas y sin alas"]
},

{
  name: "Escurridor de platos Luxury",
  category: "hogar",
  image: "/images/products/escurridor/escurridor_luxury_blanco.jpg",
  featured: false,
  colors: [
    { name: "blanco", image: "/images/products/escurridor/escurridor_luxury_blanco.jpg" },
    { name: "gris", image: "/images/products/escurridor/escurridor_luxury_gris.jpg" }
  ],
  sizes: [],
  dimensions: null,
  description: ["Diseño moderno y resistente"]
},

{
  name: "Escurridor de platos tijera",
  category: "hogar",
  image: "/images/products/escurridor/escurridor_tijera_gris.jpg",
  featured: false,
  colors: [{ name: "gris", image: "/images/products/escurridor/escurridor_tijera_gris.jpg" }],
  sizes: [],
  dimensions: null,
  description: []
},

/* ======================
ACCESORIOS
====================== */

{
  name: "Corredera para riel",
  category: "accesorios",
  image: "/images/products/rieles/corredera_simple.jpg",
  visible: false,
  featured: false,
  colors: [],
  sizes: ["Pitón de hierro", "Ruflete plástico", "Ruflete de hierro", "Pitón plástico", "Inglés", "Alfiler"],
  dimensions: null,
  description: ["Accesorios para instalación de cortinas"]
},
]
