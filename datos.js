/* ------------------------------------------------------------------
   INVITACIONES DEL PORTAFOLIO
   Para agregar una: copia una línea, cambia los datos y guarda su
   portada (480 x 935, .webp) en assets/portadas con el mismo "id".

   id      nombre del archivo de portada
   ruta    nombre del repositorio en GitHub
   nombre  lo que se lee debajo de la portada
   tipo    una de las ocasiones de la lista OCASIONES
   estilo  descripción corta del diseño
   oculta  true = no se muestra (borra ese dato para mostrarla)
------------------------------------------------------------------- */
const BASE = 'https://digitalpro-invitaciones.github.io/';
const WHATSAPP = '59179352293';

const OCASIONES = ['Bodas', 'XV años', 'Cumpleaños', 'Bautizos', 'Graduaciones', 'Baby shower', 'Homenajes'];

/* Las que aparecen en el abanico de la portada, de izquierda a derecha */
const DESTACADAS = ['gloria', 'miguel-y-carmen', 'estefania', 'juliette', 'fernando-y-mercedes'];

const INVITACIONES = [
  { id: 'miguel-y-carmen', ruta: 'MIGUEL-Y-CARMEN', nombre: 'Miguel Angel & Carmen Rosa', tipo: 'Bodas', estilo: 'Sobre verde y eucalipto' },
  { id: 'cristian-y-angie', ruta: 'GABRIEL-Y-DANIELA', nombre: 'Cristian & Angie', tipo: 'Bodas', estilo: 'Flores blancas y verde bosque' },
  { id: 'ivan-y-maya', ruta: 'MAYA-ELMER', nombre: 'Ivan & Maya', tipo: 'Bodas', estilo: 'Cuero repujado y lazo' },
  { id: 'dana-y-arturo', ruta: 'DANA-Y-ARTURO', nombre: 'Dana & Arturo', tipo: 'Bodas', estilo: 'Negro de gala y sello blanco' },
  { id: 'fernando-y-mercedes', ruta: 'FERNANDO-Y-MERCEDES', nombre: 'Fernando & Mercedes', tipo: 'Bodas', estilo: 'Rosa antiguo y salvia' },
  { id: 'luis-y-ariana', ruta: 'LUIS-Y-ARIANA', nombre: 'Luis & Ariana', tipo: 'Bodas', estilo: 'Pasaporte de viaje' },
  { id: 'jhonatan-y-rouss', ruta: 'JHONATAN-Y-ROUSS', nombre: 'Jhonatan & Rouss', tipo: 'Bodas', estilo: 'Flores lila y hojas doradas' },
  { id: 'noel-y-bianca', ruta: 'NOEL-Y-BIANCA', nombre: 'Noel & Bianca', tipo: 'Bodas', estilo: 'Lago al atardecer' },
  { id: 'sergio-y-patricia', ruta: 'SERGIO-Y-PATRICIA', nombre: 'Sergio & Patricia', tipo: 'Bodas', estilo: 'Sobre terracota' },
  { id: 'marcos-y-jeaneth', ruta: 'MARCOS-Y-JEANETH', nombre: 'Marcos & Jeaneth', tipo: 'Bodas', estilo: 'Palomas y corazón dorado' },
  { id: 'fady-y-mery', ruta: 'FADY-Y.MERY', nombre: 'Fady & Mery', tipo: 'Bodas', estilo: 'Arco salvia y rosas' },
  { id: 'wilson-y-yessica', ruta: 'WILSON-Y-YESSICA', nombre: 'Wilson & Yessica', tipo: 'Bodas', estilo: 'Rosas rojas y sobre vino' },
  { id: 'patricio-y-tomasa', ruta: 'PATRICIO-Y-TOMASA', nombre: 'Patricio & Tomasa', tipo: 'Bodas', estilo: 'Marfil y dorado' },
  { id: 'eddy-y-daniela', ruta: 'EDDY-Y-DANIELA', nombre: 'Eddy & Daniela', tipo: 'Bodas', estilo: 'Sobre dorado y flores blancas' },
  { id: 'sergio-y-nohelia', ruta: 'SERGIO-Y-NOHELIA', nombre: 'Sergio & Nohelia', tipo: 'Bodas', estilo: 'Foto de portada en el jardín' },
  { id: 'ariana-y-edgar', ruta: 'ARIANA--Y-EDGAR', nombre: 'Ariana & Edgar', tipo: 'Bodas', estilo: 'Jardín clásico en vino' },
  { id: 'jorge-y-kimberly', ruta: 'JORGE-Y-KIMBERLY', nombre: 'Jorge & Kimberly', tipo: 'Bodas', estilo: 'Pétalos y sobre vino' },
  { id: 'eloy-y-marlene', ruta: 'ELOY-Y-MARLENE', nombre: 'Eloy & Marlene', tipo: 'Bodas', estilo: 'Celeste con lazo de novia', oculta: true },

  { id: 'estefania', ruta: 'ESTEFANIA', nombre: 'Estefanía Dapfne', tipo: 'XV años', estilo: 'Castillo de noche' },
  { id: 'gloria', ruta: 'GLORIA', nombre: 'Gloria', tipo: 'XV años', estilo: 'Bola disco y luces' },
  { id: 'kiara-antonella', ruta: 'KIARA-ANTONELLA', nombre: 'Kiara Antonella', tipo: 'XV años', estilo: 'Lazo rosa' },
  { id: 'jassmin', ruta: 'JASSMIN', nombre: 'Jassmin Kenya', tipo: 'XV años', estilo: 'Palacio y rosas rojas' },
  { id: 'abby', ruta: '15-ABBY', nombre: 'Abby Adriana', tipo: 'XV años', estilo: 'Rosa y destellos' },
  { id: 'kiara-chanel', ruta: 'KIARA-CHANEL', nombre: 'Kiara Chanel', tipo: 'XV años', estilo: 'Pergamino y lirios dorados' },
  { id: 'arcely-tiffany', ruta: 'ARACELY-TIFFANY', nombre: 'Arcely Tiffany', tipo: 'XV años', estilo: 'Carta azul noche' },
  { id: 'nicole', ruta: '15-NICOLE', nombre: 'Nicole Fernanda', tipo: 'XV años', estilo: 'Lazo dorado' },
  { id: 'mayli-luciana', ruta: 'MAYLI-LUCIANA', nombre: 'Mayli Luciana', tipo: 'XV años', estilo: 'Carta con corazón', oculta: true },

  { id: 'juliette', ruta: 'DIGITAL-PRO/JULIETTE', nombre: 'Juliette, 1 año', tipo: 'Cumpleaños', estilo: 'Rancho de vaquerita' },
  { id: 'lucia-heidy', ruta: 'LUCIA-', nombre: 'Lucia Heidy, 1 año', tipo: 'Cumpleaños', estilo: 'Sirenita bajo el mar' },
  { id: 'benjamin', ruta: 'A-ITO', nombre: 'Benjamín, 1 año', tipo: 'Cumpleaños', estilo: 'Pista de carreras' },
  { id: 'rafael', ruta: 'RAFAEL', nombre: 'Rafael, 2 años', tipo: 'Cumpleaños', estilo: 'Dinosaurios' },
  { id: 'angelita', ruta: 'ANGELITA', nombre: 'Angelita, 3 años', tipo: 'Cumpleaños', estilo: 'Lazos y lunares' },
  { id: 'amber', ruta: 'AMBER', nombre: 'Amber, 5 años', tipo: 'Cumpleaños', estilo: 'Estrellas del K-pop' },
  { id: 'leonardo', ruta: 'LEO-CUMPLEA-OS', nombre: 'Leonardo, 10 años', tipo: 'Cumpleaños', estilo: 'Estadio de fútbol' },
  { id: 'irene', ruta: 'IRENE-SANCHEZ', nombre: 'Irene Jesús, 60 años', tipo: 'Cumpleaños', estilo: 'Álbum de flores' },
  { id: 'elvita', ruta: 'ELVITA', nombre: 'Elvita', tipo: 'Cumpleaños', estilo: 'Sobre kraft y hojas' },
  { id: 'lucia-video', ruta: 'LUCIA.', nombre: 'Lucía', tipo: 'Cumpleaños', estilo: 'Sobre que abre un video' },

  { id: 'camile', ruta: 'BAUTIZO-CAMILE', nombre: 'Camile Zendaya', tipo: 'Bautizos', estilo: 'Angelito en el jardín' },
  { id: 'matheo-keoma', ruta: 'MATHEO-KEOMA', nombre: 'Matheo Keoma', tipo: 'Bautizos', estilo: 'Osito y globos' },
  { id: 'jheyden', ruta: 'JHEYDEN', nombre: 'Jheyden Santiago', tipo: 'Bautizos', estilo: 'Sobre celeste' },
  { id: 'gianluigi-y-shantal', ruta: 'GIANLUIGI-SHANTAL', nombre: 'Gianluigi & Shantal', tipo: 'Bautizos', estilo: 'Dos hermanos, foto de portada' },
  { id: 'eymi', ruta: 'BAUTIZO.EYMI', nombre: 'Eymi Khaleesi', tipo: 'Bautizos', estilo: 'Entre nubes' },
  { id: 'carlos-andres', ruta: 'CARLOS-CONDORI', nombre: 'Carlos Andrés', tipo: 'Bautizos', estilo: 'Angelito clásico' },

  { id: 'nathanael', ruta: 'NATHANAEL.', nombre: 'Nathanael', tipo: 'Graduaciones', estilo: 'Código y circuitos' },
  { id: 'erick-maycol', ruta: 'ERICK-MAYCOL', nombre: 'Erick Maycol', tipo: 'Graduaciones', estilo: 'Azul y oro' },
  { id: 'euphoria', ruta: 'PRE-PROMO', nombre: 'Despedida Promo 2026', tipo: 'Graduaciones', estilo: 'Fiesta con luces violeta' },
  { id: 'estefani', ruta: 'GRADUACION-ESTEFANIA', nombre: 'Estefani', tipo: 'Graduaciones', estilo: 'Laureles dorados' },
  { id: 'brenda-mayte', ruta: 'BRENDA-FLROES', nombre: 'Brenda Mayte', tipo: 'Graduaciones', estilo: 'Tarjeta en vino' },

  { id: 'sabana', ruta: 'REY-LEON', nombre: 'Aventura en la sabana', tipo: 'Baby shower', estilo: 'Atardecer africano' },
  { id: 'andrea-y-cesar', ruta: 'BABY-SHOWER-BIKER', nombre: 'Andrea & César', tipo: 'Baby shower', estilo: 'Gatito motociclista' },
  { id: 'pedacito-de-cielo', ruta: 'BABYSHOWER.', nombre: 'Un pedacito de cielo', tipo: 'Baby shower', estilo: 'Osito en paracaídas' },
  { id: 'henry-y-lizeth', ruta: 'REVELACION-DE-GENERO', nombre: 'Henry & Lizeth', tipo: 'Baby shower', estilo: 'Revelación de género' },

  { id: 'carlos-caballero', ruta: 'CABO-DE-A-O', nombre: 'Dr. Carlos Caballero', tipo: 'Homenajes', estilo: 'Cabo de año' },
];
