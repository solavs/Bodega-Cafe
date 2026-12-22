/* Bodega Café · vista previa — JS sin dependencias */
(function () {
  'use strict';

  var WA_NUMBER = '50378559061';
  var root = document.documentElement;
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
     Textos (ES / EN)
  ------------------------------------------------------------------ */
  var T = {
    es: {
      'skip': 'Saltar al menú',
      'nav.menu': 'Menú', 'nav.visit': 'Dirección',
      'drawer.open': 'Abrir menú', 'drawer.close': 'Cerrar menú', 'drawer.aria': 'Menú principal', 'drawer.home': 'Inicio', 'ws.title': 'Talleres', 'ws.kicker': 'Taller de métodos', 'ws.name': 'El arte de la prensa francesa', 'ws.lead': 'Técnica, extracción y bebidas creativas: aprenda a preparar café con la técnica correcta y a lograr un sabor más intenso y equilibrado.', 'ws.kitTitle': 'Se lleva su kit cafetero', 'ws.kit1': 'Café gourmet (200 g)', 'ws.kit2': 'Prensa francesa de 1 L', 'ws.kit3': 'Espumador de leche', 'ws.kit4': 'Taza de cerámica', 'ws.meta': 'Última edición: 18 de abril de 2026 · $40 · cupos limitados', 'ws.cta': 'Inscribirme por WhatsApp',
      'msg.ws': '¡Hola, Bodega Café! Quisiera formar parte del taller «{w}». ¿Me comparten la información para inscribirme?', 'drawer.contact': 'Contacto',
      'lb.aria': 'Galería de fotos', 'lb.close': 'Cerrar', 'lb.prev': 'Foto anterior', 'lb.next': 'Foto siguiente', 'lb.photo': 'Ver foto {n} de {t}',
      'menu.sub': 'Quitar uno', 'rev.starsAria': '4.8 de 5 estrellas', 'rev.aria': 'Opiniones de clientes', 'rev.google': 'Reseña en Google', 'rev.five': '5 de 5 estrellas', 'rev.prev': 'Opinión anterior', 'rev.next': 'Opinión siguiente', 'rev.sampleTag': 'Muestra', 'rev.sampleText': 'Aquí irá una opinión corta y real de un cliente de Google.', 'rev.sampleBy': 'Opinión {n} de 5 · Google', 'rev.sampleNote': 'Opiniones de muestra; se reemplazan por reseñas reales de Google.',
      'hours.svtime': 'Hora de El Salvador: {t}',
      'lang.aria': 'Cambiar idioma a inglés',
      'hero.tag': 'Ven, crea y disfruta',
      'hero.line': 'Un cafecito bien hecho y un rincón tranquilo para quedarse, en pleno Paseo El Carmen.',
      'hero.google': 'en Google',
      'hero.cta': 'Ver el menú', 'hero.cta2': 'Cómo llegar', 'hero.cta3': 'Ver horario',
      'band.title': 'Como en casa, entre amigos',
      'band.body': 'Donde los momentos importan. Ven a compartir y disfrutar de lo que Bodega Café tiene para ti.',
      'menu.title': 'Menú',
      'menu.notice': 'Menú y precios de muestra para esta vista previa; se reemplazan por el menú real.',
      'menu.catsAria': 'Categorías del menú',
      'menu.add': 'Agregar al pedido', 'menu.added': 'Agregado: ',
      'menu.empty': 'Pronto agregaremos productos en esta categoría.',
      'menu.house': 'De la casa',
      'exp.title': 'Vive la experiencia',
      'exp.lead': 'Un café de la mañana, una plática que se alarga o una tarde de trabajo con algo dulce al lado: en el Paseo El Carmen está el lugar que buscas.',
      'exp.motto': 'Ven, crea y disfruta',
      'rev.title': 'Lo que dicen sus clientes',
      'rev.src': 'Calificación en Google',
      'rev.body': 'Una calificación así se gana taza por taza. Lea las opiniones completas, tal como las escribieron sus clientes.',
      'rev.cta': 'Leer opiniones en Google',
      'order.title': 'Su pedido',
      'order.lead': 'Agregue productos desde el menú con el botón +, complete sus datos y le armamos el mensaje listo para enviar. Lo tendremos listo para cuando llegue.',
      'order.cart': 'Productos',
      'order.empty': 'Aún no ha agregado productos. Puede hacerlo desde el menú.',
      'order.total': 'Total aproximado',
      'order.name': 'Su nombre', 'order.nameErr': 'Escriba su nombre para saber a quién atender.',
      'order.people': 'Personas', 'order.day': 'Día', 'order.dayHint': 'Lunes a sábado', 'order.dayPh': 'Elija el día', 'order.dayErr': 'Elija el día.', 'order.time': 'Hora', 'order.timeFirst': 'Primero elija el día', 'order.timeHint': '{a} – {b}', 'order.timeErr': 'Escriba la hora.', 'order.timeRange': 'Fuera del horario: cámbiela a una hora de {a} a {b}',
      'cal.prev': 'Mes anterior', 'cal.next': 'Mes siguiente', 'cal.note': 'Los días en gris no hay atención.', 'cal.closed': 'sin atención',
      'order.note': 'Nota (opcional)', 'order.peopleErr': 'Indique cuántas personas.', 'order.noteErr': 'Escriba una nota (por ejemplo, «ninguna»).', 'order.notePh': 'Ej.: leche deslactosada, sin azúcar…',
      'order.send': 'Enviar por WhatsApp',
      'order.less': 'Quitar uno', 'order.more': 'Agregar uno',
      'visit.title': 'Dirección',
      'visit.tip': 'Consejo: los fines de semana el paseo se llena; si viene en carro, llegue con tiempo para parquear.',
      
      'hours.title': 'Horario', 'hours.caption': 'Horario de atención',
      'hours.today': 'Hoy', 'hours.closed': 'Cerrado', 'foot.contact': 'Contacto', 'foot.callHint': 'Toque el número para llamar.',
      'hours.openUntil': 'Abierto ahora · cierra a las {t}',
      'hours.opensAt': 'Cerrado ahora · abre {d} a las {t}',
      'hours.todayWord': 'hoy', 'hours.tomorrow': 'mañana',
      'foot.photos': 'Fotos de la galería y del taller: Bodega Café. Fotos del menú y de la franja: ilustrativas de Unsplash (Licencia Unsplash); se reemplazan por fotos propias.',
      'foot.creditsLink': 'Créditos de fotos y fuentes',
      'foot.fonts': 'Tipografías Gloock y Montserrat (SIL Open Font License). Logo © Bodega Café.',
      'foot.by': 'Vista previa preparada por Solavs',
      'fab.aria': 'Escribir por WhatsApp',
      'msg.hello': '¡Hola, Bodega Café! Le escribe {n}.',
      'msg.helloAnon': '¡Hola, Bodega Café!',
      'msg.intro': 'Quisiera hacer un pedido; llegaré al local.',
      'msg.order': 'Pedido:', 'msg.total': 'Total aproximado: {t}',
      'msg.people': 'Personas: {p}', 'msg.when': 'Día y hora: {w}', 'msg.note': 'Nota: {x}',
      'msg.thanks': '¡Muchas gracias!',
      'msg.fab': '¡Hola, Bodega Café! Quisiera hacer una consulta.',
      'choice.title': '¿Qué desea hacer?',
      'choice.lead': 'Puede ordenar en nuestro menú virtual o comunicarse directamente por WhatsApp.',
      'choice.menu': 'Ordenar en el menú virtual', 'choice.menuSub': 'Elija sus productos y envíe su pedido',
      'choice.wa': 'Escribir por WhatsApp', 'choice.waSub': 'Para consultas o dudas',
      'title': 'Bodega Café · Cafetería en el Paseo El Carmen, Santa Tecla'
    },
    en: {
      'skip': 'Skip to menu',
      'nav.menu': 'Menu', 'nav.visit': 'Address',
      'drawer.open': 'Open menu', 'drawer.close': 'Close menu', 'drawer.aria': 'Main menu', 'drawer.home': 'Home', 'ws.title': 'Workshops', 'ws.kicker': 'Brewing methods workshop', 'ws.name': 'The art of the French press', 'ws.lead': 'Technique, extraction and creative drinks: learn to brew coffee the right way and get a fuller, more balanced flavour.', 'ws.kitTitle': 'You take home a coffee kit', 'ws.kit1': 'Gourmet coffee (200 g)', 'ws.kit2': '1 L French press', 'ws.kit3': 'Milk frother', 'ws.kit4': 'Ceramic mug', 'ws.meta': 'Last edition: April 18, 2026 · $40 · limited spots', 'ws.cta': 'Sign up on WhatsApp', 'drawer.contact': 'Contact',
      'lb.aria': 'Photo gallery', 'lb.close': 'Close', 'lb.prev': 'Previous photo', 'lb.next': 'Next photo', 'lb.photo': 'View photo {n} of {t}',
      'menu.sub': 'Remove one', 'rev.starsAria': '4.8 out of 5 stars', 'rev.aria': 'Customer reviews', 'rev.google': 'Google review', 'rev.five': '5 out of 5 stars', 'rev.prev': 'Previous review', 'rev.next': 'Next review', 'rev.sampleTag': 'Sample', 'rev.sampleText': 'A short, real review from a Google customer will go here.', 'rev.sampleBy': 'Review {n} of 5 · Google', 'rev.sampleNote': 'Sample reviews; they will be replaced by real Google reviews.',
      'hours.svtime': 'El Salvador time: {t}',
      'lang.aria': 'Switch language to Spanish',
      'hero.tag': 'Come, create and enjoy',
      'hero.line': 'Carefully made coffee and a quiet corner to linger, right on Paseo El Carmen.',
      'hero.google': 'on Google',
      'hero.cta': 'See the menu', 'hero.cta2': 'Directions', 'hero.cta3': 'See hours',
      'band.title': 'Like home, among friends',
      'band.body': 'Where moments matter. Come share and enjoy everything Bodega Café has for you.',
      'menu.title': 'Menu',
      'menu.notice': 'Sample menu and prices for this preview; they will be replaced with the real menu.',
      'menu.catsAria': 'Menu categories',
      'menu.add': 'Add to order', 'menu.added': 'Added: ',
      'menu.empty': 'Items for this category are coming soon.',
      'menu.house': 'House special',
      'exp.title': 'Live the experience',
      'exp.lead': 'A morning coffee, a chat that runs long or an afternoon of work with something sweet on the side: Paseo El Carmen is the place you’re looking for.',
      'exp.motto': 'Come, create and enjoy',
      'rev.title': 'What customers say',
      'rev.src': 'Google rating',
      'rev.body': 'A rating like this is earned one cup at a time. Read the full reviews, exactly as customers wrote them.',
      'rev.cta': 'Read reviews on Google',
      'order.title': 'Your order',
      'order.lead': 'Add items from the menu with the + button, fill in your details and we will put the message together, ready to send. It will be ready when you arrive.',
      'order.cart': 'Items',
      'order.empty': 'You haven’t added anything yet. You can do it from the menu.',
      'order.total': 'Approximate total',
      'order.name': 'Your name', 'order.nameErr': 'Please enter your name so we know who to look after.',
      'order.people': 'People', 'order.day': 'Day', 'order.dayHint': 'Monday to Saturday', 'order.dayPh': 'Choose a day', 'order.dayErr': 'Choose a day.', 'order.time': 'Time', 'order.timeFirst': 'Choose a day first', 'order.timeHint': '{a} – {b}', 'order.timeErr': 'Type the time.', 'order.timeRange': 'Outside our hours: change it to a time from {a} to {b}',
      'cal.prev': 'Previous month', 'cal.next': 'Next month', 'cal.note': 'Greyed-out days are closed.', 'cal.closed': 'closed',
      'order.note': 'Note (optional)', 'order.peopleErr': 'Tell us how many people.', 'order.noteErr': 'Write a note (for example, “none”).', 'order.notePh': 'e.g. lactose-free milk, no sugar…',
      'order.send': 'Send on WhatsApp',
      'order.less': 'Remove one', 'order.more': 'Add one',
      'visit.title': 'Address',
      'visit.tip': 'Tip: the paseo gets busy on weekends; if you drive, allow extra time to park.',
      
      'hours.title': 'Opening hours', 'hours.caption': 'Opening hours',
      'hours.today': 'Today', 'hours.closed': 'Closed', 'foot.contact': 'Contact', 'foot.callHint': 'Tap the number to call.',
      'hours.openUntil': 'Open now · closes at {t}',
      'hours.opensAt': 'Closed now · opens {d} at {t}',
      'hours.todayWord': 'today', 'hours.tomorrow': 'tomorrow',
      'foot.photos': 'Gallery and workshop photos: Bodega Café. Menu and banner photos: illustrative, from Unsplash (Unsplash License); to be replaced with the café’s own.',
      'foot.creditsLink': 'Photo and font credits',
      'foot.fonts': 'Gloock and Montserrat typefaces (SIL Open Font License). Logo © Bodega Café.',
      'foot.by': 'Preview prepared by Solavs',
      'fab.aria': 'Message us on WhatsApp',
      'msg.hello': 'Hi, Bodega Café! This is {n}.',
      'msg.helloAnon': 'Hi, Bodega Café!',
      'msg.intro': 'I’d like to place an order; I’ll come to the café.',
      'msg.order': 'Order:', 'msg.total': 'Approximate total: {t}',
      'msg.people': 'People: {p}', 'msg.when': 'Day and time: {w}', 'msg.note': 'Note: {x}',
      'msg.thanks': 'Thank you!',
      'msg.fab': 'Hi, Bodega Café! I have a question.',
      'choice.title': 'What would you like to do?',
      'choice.lead': 'You can order from our online menu or message us directly on WhatsApp.',
      'choice.menu': 'Order from the online menu', 'choice.menuSub': 'Pick your items and send your order',
      'choice.wa': 'Message us on WhatsApp', 'choice.waSub': 'For questions or inquiries',
      'title': 'Bodega Café · Coffee shop on Paseo El Carmen, Santa Tecla'
    }
  };

  /* ------------------------------------------------------------------
     Menú de muestra (se reemplaza por el real)
  ------------------------------------------------------------------ */
  var MENU = [
    { id: 'calientes', es: 'Bebidas calientes', en: 'Hot drinks', items: [
      { id: 'casa', img: 'casa', price: 3.50, house: true, es: ['Latte Bodega', 'Latte con caramelo y un toque de canela.'], en: ['Bodega Latte', 'Latte with caramel and a hint of cinnamon.'] },
      { id: 'espresso', img: 'espresso', price: 1.75, es: ['Espresso', 'Corto e intenso.'], en: ['Espresso', 'Short and intense.'] },
      { id: 'americano', img: 'americano', price: 2.00, es: ['Americano', 'Espresso alargado con agua caliente.'], en: ['Americano', 'Espresso lengthened with hot water.'] },
      { id: 'capuchino', img: 'capuchino', price: 2.75, es: ['Capuchino', 'Espresso, leche vaporizada y bastante espuma.'], en: ['Cappuccino', 'Espresso, steamed milk and plenty of foam.'] },
      { id: 'latte', img: 'latte', price: 3.00, es: ['Latte', 'Suave y cremoso, con arte en la taza.'], en: ['Latte', 'Smooth and creamy, with latte art.'] },
      { id: 'chocolate', img: 'chocolate', price: 2.75, es: ['Chocolate caliente', 'Espeso y reconfortante, para las tardes frescas de Santa Tecla.'], en: ['Hot chocolate', 'Thick and comforting, for cool Santa Tecla afternoons.'] }
    ]},
    { id: 'frias', es: 'Bebidas frías', en: 'Cold drinks', items: [
      { id: 'frappe', img: 'frappe', price: 4.25, house: true, es: ['Frappé de galleta Oreo', 'Café, leche, hielo y galleta, con sirope de chocolate.'], en: ['Oreo cookie frappé', 'Coffee, milk, ice and cookies, with chocolate syrup.'] },
      { id: 'helado', img: 'helado', price: 3.00, es: ['Café helado', 'Espresso con leche fría sobre hielo.'], en: ['Iced coffee', 'Espresso and cold milk over ice.'] },
      { id: 'coldbrew', img: 'coldbrew', price: 3.50, es: ['Cold brew', 'Reposado en frío por horas: suave y sin amargor.'], en: ['Cold brew', 'Steeped cold for hours: smooth, never bitter.'] },
      { id: 'te', img: 'te', price: 2.25, es: ['Té frío de limón', 'Refrescante, con limón natural.'], en: ['Iced lemon tea', 'Refreshing, with fresh lemon.'] },
      { id: 'jugo', img: 'jugo', price: 2.50, es: ['Jugo de naranja natural', 'Recién exprimido.'], en: ['Fresh orange juice', 'Freshly squeezed.'] }
    ]},
    { id: 'desayunos', es: 'Desayunos', en: 'Breakfast', items: [
      { id: 'panqueques', img: 'panqueques', price: 4.75, es: ['Panqueques', 'Con miel, banano y moras.'], en: ['Pancakes', 'With honey, banana and berries.'] },
      { id: 'francesa', img: 'francesa', price: 4.50, es: ['Tostadas francesas', 'Con banano, arándanos y miel.'], en: ['French toast', 'With banana, blueberries and honey.'] },
      { id: 'aguacate', img: 'aguacate', price: 4.25, es: ['Tostada de aguacate y huevo', 'Pan tostado, aguacate y huevo frito.'], en: ['Avocado and egg toast', 'Toasted bread, avocado and a fried egg.'] },
      { id: 'waffles', img: 'waffles', price: 4.25, es: ['Waffles', 'Dorados, con miel y fruta.'], en: ['Waffles', 'Golden, with honey and fruit.'] }
    ]},
    { id: 'salados', es: 'Sándwiches', en: 'Sandwiches', items: [
      { id: 'panini', img: 'panini', price: 5.25, es: ['Panini de pollo y pesto', 'Pollo, queso y pesto en pan tostado.'], en: ['Chicken pesto panini', 'Chicken, cheese and pesto on toasted bread.'] },
      { id: 'baguette', img: 'baguette', price: 5.50, es: ['Baguette caprese', 'Tomate, queso fresco y albahaca.'], en: ['Caprese baguette', 'Tomato, fresh cheese and basil.'] },
      { id: 'tostado', img: 'tostado', price: 3.75, es: ['Sándwich tostado de jamón y queso', 'El clásico, bien dorado.'], en: ['Toasted ham and cheese sandwich', 'The classic, nicely golden.'] }
    ]},
    { id: 'postres', es: 'Postres y panadería', en: 'Desserts & bakery', items: [
      { id: 'crepas', img: 'crepas', price: 4.25, es: ['Crepas de naranja y miel', 'Delgadas, con naranja y un hilo de miel.'], en: ['Orange and honey crêpes', 'Thin crêpes with orange and a drizzle of honey.'] },
      { id: 'cheesecake', img: 'cheesecake', price: 3.50, es: ['Cheesecake de moras', 'Cremoso, con mermelada de moras.'], en: ['Blueberry cheesecake', 'Creamy, topped with blueberry jam.'] },
      { id: 'brownie', img: 'brownie', price: 2.75, es: ['Brownie', 'De chocolate, con salsa tibia.'], en: ['Brownie', 'Chocolate brownie with warm sauce.'] },
      { id: 'croissant', img: 'croissant', price: 1.75, es: ['Croissant de mantequilla', 'Hojaldrado y recién horneado.'], en: ['Butter croissant', 'Flaky and freshly baked.'] },
      { id: 'muffin', img: 'muffin', price: 2.00, es: ['Muffin de arándanos', 'Esponjoso, con arándanos.'], en: ['Blueberry muffin', 'Fluffy, with blueberries.'] },
      { id: 'galletas', img: 'galletas', price: 1.25, es: ['Galleta con chispas', 'Con chispas de chocolate.'], en: ['Chocolate chip cookie', 'Loaded with chocolate chips.'] }
    ]}
  ];

  /* Peor caso para probar la interfaz: ?demo=peor */
  if (/[?&]demo=peor/.test(location.search)) {
    MENU = [
      { id: 'largos', es: 'Bebidas calientes de especialidad preparadas al momento con granos de altura', en: 'Specialty hot drinks brewed to order with high-altitude beans', items: [
        { id: 'x1', img: 'casa', price: 1234.5, house: true, es: ['Latte doble de vainilla francesa con leche de almendras, canela de Ceilán, caramelo salado y crema batida extra', 'Descripción muy larga que sigue y sigue para probar cómo se corta el texto en la tarjeta del menú cuando el dueño escribe demasiado sobre su bebida favorita y no para nunca.'], en: ['Double French-vanilla latte with almond milk, Ceylon cinnamon, salted caramel and extra whipped cream', 'A very long description that goes on and on to test how the text is clipped on the menu card when the owner writes too much about a favourite drink.'] },
        { id: 'x2', img: '', price: 0.5, es: ['Té', ''], en: ['Tea', ''] },
        { id: 'x3', img: 'latte', price: 99999.99, es: ['Supercalifragilisticoespialidosocappuccinoextragrande', 'Palabra sin espacios.'], en: ['Supercalifragilisticexpialidociouscappuccinoextralarge', 'No spaces.'] },
        { id: 'x4', img: 'espresso', price: 2, es: ['Café ☕️ con 🍪 y emoji 🇸🇻', 'Prueba de emoji.'], en: ['Coffee ☕️ with 🍪 and emoji 🇸🇻', 'Emoji test.'] }
      ]},
      { id: 'vacia', es: 'Categoría vacía', en: 'Empty category', items: [] }
    ];
  }

  /* ------------------------------------------------------------------
     Opiniones destacadas: copiar aquí reseñas REALES de Google (cortas).
     Formato: { es: 'texto', en: 'text', by: 'Nombre como aparece en Google' }
     Mientras esté vacío, el carrusel no se muestra.
  ------------------------------------------------------------------ */
  /* Reseñas reales de Google, enviadas por el negocio (extractos cortos). */
  var REVIEWS = [
    { by: 'Xawuel Awaya', es: 'Muy rico, la atención exelente, te hacen sentir muy bien… Sus cafés y capuchinos de película…', en: 'Delicious, excellent service, they make you feel very welcome… Their coffees and cappuccinos are out of this world…' },
    { by: 'Jacqueline Panama', es: 'Excelente lugar para tomar café de primera calidad.', en: 'An excellent place for top-quality coffee.' },
    { by: 'Dalila Chávez', es: 'Café súper delicioso!!! Amabilidad 10/10. Definitivamente tengo que volver para probar los desayunos.', en: 'Super delicious coffee!!! Friendliness 10/10. I definitely have to come back to try the breakfasts.' },
    { by: 'Carmen Figueroa', es: 'Desde que lo descubrí sólo ahí compro el café, lo muelen al instante y eso hace que café mantenga el aroma.', en: 'Since I found it, it’s the only place I buy coffee: they grind it on the spot and it keeps its aroma.' }
  ];
  var CAT_ICON = { calientes: 'i-cup', frias: 'i-juice', desayunos: 'i-egg', salados: 'i-sandwich', postres: 'i-cake' };

  /* ------------------------------------------------------------------
     Estado
  ------------------------------------------------------------------ */
  var lang = root.lang === 'en' ? 'en' : 'es';
  var cart = {}; // id -> qty
  try { cart = JSON.parse(sessionStorage.getItem('bc-cart') || '{}') || {}; } catch (e) { cart = {}; }

  function t(k) { return (T[lang] && T[lang][k]) || T.es[k] || k; }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function money(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function findItem(id) {
    for (var i = 0; i < MENU.length; i++) for (var j = 0; j < MENU[i].items.length; j++) if (MENU[i].items[j].id === id) return MENU[i].items[j];
    return null;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var BEAN = '<svg viewBox="0 0 100 125" aria-hidden="true"><g transform="rotate(-18 50 62)"><ellipse cx="50" cy="62" rx="38" ry="54" fill="currentColor"/><path d="M45 12c9 17-11 29 0 52s-7 37 5 50" fill="none" stroke="#F5E7DE" stroke-width="7" stroke-linecap="round"/></g></svg>';
  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';
  function stepHTML(it, animate) {
    var q = cart[it.id] || 0, name = it[lang][0], a = animate ? ' step__in' : '';
    return (q ? '<button class="sub' + a + '" type="button" data-sub="' + it.id + '" aria-label="' + esc(t('menu.sub') + ': ' + name) + '">' + MINUS + '</button>' +
                '<span class="step__n' + a + '" aria-live="polite">' + q + '</span>' : '') +
      '<button class="add" type="button" data-add="' + it.id + '" aria-label="' + esc(t('menu.add') + ': ' + name) + '">' + PLUS + '</button>';
  }
  function updateStep(id, animate) {
    var box = menuList.querySelector('[data-step="' + id + '"]'), it = findItem(id); if (!box || !it) return;
    var hadQty = box.classList.contains('has-qty'), q = cart[id] || 0;
    var focusAdd = document.activeElement && document.activeElement.closest('[data-step="' + id + '"]');
    var focusWas = focusAdd ? (document.activeElement.hasAttribute('data-sub') ? 'sub' : 'add') : null;
    box.innerHTML = stepHTML(it, animate && !hadQty && q > 0);
    box.classList.toggle('has-qty', q > 0);
    if (focusWas) { var f = box.querySelector(focusWas === 'sub' && q ? '[data-sub]' : '[data-add]'); if (f) f.focus(); }
  }

  /* ------------------------------------------------------------------
     Render del menú
  ------------------------------------------------------------------ */
  var catsTrack = document.getElementById('catsTrack');
  var menuList = document.getElementById('menuList');

  function renderMenu() {
    var chips = '', html = '';
    MENU.forEach(function (c) {
      chips += '<button class="chip" type="button" role="tab" id="tab-' + c.id + '" aria-controls="cat-' + c.id + '" data-cat="' + c.id + '" title="' + esc(c[lang]) + '"><svg class="chip__i" aria-hidden="true"><use href="#' + (CAT_ICON[c.id] || 'i-bean') + '"/></svg><span>' + esc(c[lang]) + '</span></button>';
      html += '<section class="cat" role="tabpanel" id="cat-' + c.id + '" aria-labelledby="h-' + c.id + '" tabindex="-1">' +
        '<div class="cat__head sr"><span class="cat__bean">' + BEAN + '</span><h3 class="cat__title" id="h-' + c.id + '">' + esc(c[lang]) + '</h3></div>';
      if (!c.items.length) {
        html += '<p class="empty-cat">' + esc(t('menu.empty')) + '</p>';
      } else {
        html += '<ul class="items">';
        c.items.forEach(function (it) {
          var name = it[lang][0], desc = it[lang][1];
          var img = it.img
            ? '<div class="item__img"><img src="assets/img/' + it.img + '-400.webp" srcset="assets/img/' + it.img + '-400.webp 400w, assets/img/' + it.img + '-800.webp 800w" sizes="88px" alt="" loading="lazy" decoding="async" width="400" height="320"></div>'
            : '<div class="item__img item__img--empty">' + BEAN + '</div>';
          html += '<li class="item">' + img +
            '<div class="item__body">' +
              '<p class="item__name" title="' + esc(name) + '">' + esc(name) + '</p>' +
              (desc ? '<p class="item__desc" title="' + esc(desc) + '">' + esc(desc) + '</p>' : '') +
              '<div class="item__foot"><p class="item__price">' + money(it.price) + '</p>' + (it.house ? '<span class="tag">' + esc(t('menu.house')) + '</span>' : '') +
              '<div class="step' + (cart[it.id] ? ' has-qty' : '') + '" data-step="' + it.id + '">' + stepHTML(it, false) + '</div></div>' +
            '</div>' +
            '</li>';
        });
        html += '</ul>';
      }
      html += '</section>';
    });
    catsTrack.innerHTML = chips;
    menuList.innerHTML = html;
    var keep = activeCat && MENU.some(function (c) { return c.id === activeCat; }) ? activeCat : (MENU[0] && MENU[0].id);
    showCat(keep, false);
  }

  /* Pestañas: solo se muestra la categoría elegida */
  var activeCat = null;
  function showCat(id, fromUser) {
    if (!id) return;
    var changed = activeCat !== id;
    activeCat = id;
    catsTrack.querySelectorAll('.chip').forEach(function (ch) {
      var on = ch.getAttribute('data-cat') === id;
      ch.setAttribute('aria-selected', on ? 'true' : 'false');
      ch.tabIndex = on ? 0 : -1;
      if (on) { ch.setAttribute('aria-current', 'true'); } else { ch.removeAttribute('aria-current'); }
      if (on && fromUser) {
        var left = ch.offsetLeft - (catsTrack.clientWidth - ch.offsetWidth) / 2;
        catsTrack.scrollTo({ left: left, behavior: reduceMQ.matches ? 'auto' : 'smooth' });
      }
    });
    menuList.querySelectorAll('.cat').forEach(function (sec) {
      var on = sec.id === 'cat-' + id;
      sec.hidden = !on;
      if (on && fromUser && changed) {
        sec.classList.remove('is-entering'); void sec.offsetWidth; sec.classList.add('is-entering');
      }
    });
    if (fromUser) {
      /* Si el usuario venía más abajo, sube al inicio de la lista para ver la categoría desde arriba */
      var barH = document.getElementById('cats').getBoundingClientRect().bottom;
      var top = menuList.getBoundingClientRect().top;
      if (top < barH) window.scrollTo({ top: window.scrollY + top - barH - 8, behavior: 'auto' });
    }
  }
  catsTrack.addEventListener('click', function (e) {
    var ch = e.target.closest('.chip'); if (!ch) return;
    showCat(ch.getAttribute('data-cat'), true);
  });
  catsTrack.addEventListener('keydown', function (e) {
    var keys = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' };
    if (!(e.key in keys)) return;
    e.preventDefault();
    var chips = [].slice.call(catsTrack.querySelectorAll('.chip'));
    var i = chips.findIndex(function (c) { return c.getAttribute('data-cat') === activeCat; });
    var k = keys[e.key];
    var n = k === 'first' ? 0 : k === 'last' ? chips.length - 1 : (i + k + chips.length) % chips.length;
    showCat(chips[n].getAttribute('data-cat'), true);
    chips[n].focus();
  });

  /* ------------------------------------------------------------------
     Pedido
  ------------------------------------------------------------------ */
  var toastEl = document.getElementById('toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1800);
  }
  function saveCart() { try { sessionStorage.setItem('bc-cart', JSON.stringify(cart)); } catch (e) {} }

  menuList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add], [data-sub]'); if (!b) return;
    var plus = b.hasAttribute('data-add');
    var id = b.getAttribute(plus ? 'data-add' : 'data-sub'), it = findItem(id); if (!it) return;
    cart[id] = Math.max(0, (cart[id] || 0) + (plus ? 1 : -1));
    if (!cart[id]) delete cart[id];
    saveCart(); renderCart(); updateStep(id, true);
    if (plus) toast(t('menu.added') + it[lang][0] + ' ×' + cart[id]);
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch (err) {} }
  });

  var cartList = document.getElementById('cartList'), cartEmpty = document.getElementById('cartEmpty'), cartTotal = document.getElementById('cartTotal');
  var fabCount = document.getElementById('fabCount');
  function cartEntries() {
    return Object.keys(cart).map(function (id) { return { it: findItem(id), q: cart[id] }; }).filter(function (x) { return x.it && x.q > 0; });
  }
  function renderCart() {
    var list = cartEntries(), total = 0, count = 0, html = '';
    list.forEach(function (x) {
      total += x.it.price * x.q; count += x.q;
      html += '<li class="cart__row"><p class="cart__name"><span class="cart__label">' + esc(x.it[lang][0]) + '</span><small>' + money(x.it.price) + ' × ' + x.q + '</small></p>' +
        '<div class="qty"><button type="button" data-q="-1" data-id="' + x.it.id + '" aria-label="' + esc(t('order.less') + ': ' + x.it[lang][0]) + '">−</button>' +
        '<output aria-live="polite">' + x.q + '</output>' +
        '<button type="button" data-q="1" data-id="' + x.it.id + '" aria-label="' + esc(t('order.more') + ': ' + x.it[lang][0]) + '">+</button></div></li>';
    });
    cartList.innerHTML = html;
    cartEmpty.hidden = list.length > 0;
    cartTotal.hidden = !list.length;
    cartTotal.innerHTML = '<span>' + esc(t('order.total')) + '</span><span>' + money(total) + '</span>';
    fabCount.hidden = !count; fabCount.textContent = count > 99 ? '99+' : count;
    updatePreview();
  }
  cartList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]'); if (!b) return;
    var id = b.getAttribute('data-id');
    cart[id] = Math.max(0, (cart[id] || 0) + Number(b.getAttribute('data-q')));
    if (!cart[id]) delete cart[id];
    saveCart(); renderCart(); updateStep(id, false);
  });

  var form = document.getElementById('orderForm'), preview = document.getElementById('msgPreview');
  // El mensaje de WhatsApp siempre va en español: lo leen los trabajadores del café
  function es(k) { return T.es[k]; }
  function buildMessage() {
    var fd = new FormData(form);
    var name = (fd.get('name') || '').toString().trim();
    var people = (fd.get('people') || '').toString().trim();
    var when = whenText();
    var note = (fd.get('note') || '').toString().trim();
    var lines = [];
    lines.push(name ? fmt(es('msg.hello'), { n: name }) : es('msg.helloAnon'));
    lines.push(es('msg.intro'));
    var list = cartEntries();
    if (list.length) {
      var total = 0;
      lines.push('', es('msg.order'));
      list.forEach(function (x) { total += x.it.price * x.q; lines.push('• ' + x.q + ' × ' + x.it.es[0] + ' (' + money(x.it.price * x.q) + ')'); });
      lines.push(fmt(es('msg.total'), { t: money(total) }));
    }
    var extra = [];
    if (people) extra.push(fmt(es('msg.people'), { p: people }));
    if (when) extra.push(fmt(es('msg.when'), { w: when }));
    if (note) extra.push(fmt(es('msg.note'), { x: note }));
    if (extra.length) lines.push(''), lines.push.apply(lines, extra);
    lines.push('', es('msg.thanks'));
    return lines.join('\n');
  }
  /* Check verde junto al label de Día y Hora cuando el valor es válido */
  function markOk() {
    var d = document.getElementById('fDay'), tm = document.getElementById('fTime');
    if (d) d.closest('.field').classList.toggle('is-ok', !!pickedDay);
    if (tm) tm.closest('.field').classList.toggle('is-ok', !!pickedDay && timeOk());
  }
  function updatePreview() { if (preview) preview.textContent = buildMessage(); try { markOk(); } catch (e) {} }
  var REQUIRED = ['fName', 'fPeople', 'fDay', 'fTime'];
  function isValid(el) {
    if (el.id === 'fDay') return !!pickedDay;
    if (el.id === 'fTime') { timeMsg(); return timeOk(); }
    var v = el.value.trim();
    if (el.type === 'number') return v !== '' && Number(v) >= 1 && Number(v) <= 30;
    return v.length > 0;
  }
  function setError(el, bad) {
    var f = el.closest('.field');
    f.classList.toggle('has-error', bad);
    if (bad) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', el.id + 'Err'); }
    else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
  }
  form.addEventListener('input', function (e) {
    if (REQUIRED.indexOf(e.target.id) > -1 && e.target.closest('.field').classList.contains('has-error') && isValid(e.target)) setError(e.target, false);
    updatePreview();
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    REQUIRED.forEach(function (id) {
      var el = document.getElementById(id), bad = !isValid(el);
      setError(el, bad);
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) { firstBad.focus(); return; }
    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage());
    window.open(url, '_blank', 'noopener');
  });

  var fab = document.getElementById('waFab');
  function updateFab() {
    fab.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(T.es['msg.fab']);
    var fw = document.getElementById('footWa'); if (fw) fw.href = fab.href;
    var cw = document.getElementById('choiceWa'); if (cw) cw.href = fab.href;
    var ww = document.getElementById('wsWa'); if (ww) ww.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(fmt(T.es['msg.ws'], { w: T.es['ws.name'] }));
  }

  /* Botón flotante: antes de ir a WhatsApp, el cliente elige entre el menú virtual o una consulta directa */
  var choice = document.getElementById('waChoice');
  function closeChoice(after) {
    if (!choice.open) { if (after) after(); return; }
    if (reduceMQ.matches || window.matchMedia('(max-width: 639.98px)').matches) { choice.close(); if (after) after(); return; }
    choice.classList.add('is-closing');
    var done = false, fin = function () { if (done) return; done = true; choice.classList.remove('is-closing'); choice.close(); if (after) after(); };
    choice.querySelector('.choice__panel').addEventListener('transitionend', fin, { once: true });
    setTimeout(fin, 260);
  }
  if (choice && choice.showModal) {
    fab.addEventListener('click', function (e) {
      e.preventDefault();
      if (choice.open) return;
      choice.classList.remove('is-closing'); choice.showModal();
    });
    document.getElementById('choiceClose').addEventListener('click', function () { closeChoice(function () { fab.focus(); }); });
    choice.addEventListener('click', function (e) { if (e.target === choice) closeChoice(); });
    choice.addEventListener('cancel', function (e) { e.preventDefault(); closeChoice(function () { fab.focus(); }); });
    document.getElementById('choiceMenu').addEventListener('click', function (e) {
      e.preventDefault();
      choice.classList.remove('is-closing'); choice.close();
      document.getElementById('menu').scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth', block: 'start' });
    });
    document.getElementById('choiceWa').addEventListener('click', function () { choice.classList.remove('is-closing'); choice.close(); });
  }

  /* ------------------------------------------------------------------
     Horario (hora de El Salvador, UTC−6)
  ------------------------------------------------------------------ */
  var HOURS = { 0: null, 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [10, 19], 6: [10, 19] };
  var DAYS = { es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  function hh(h) {
    var p = h >= 12 ? 'p.m.' : 'a.m.', x = h % 12 || 12;
    return x + ' ' + p;
  }
  /* Hora oficial de El Salvador (America/El_Salvador, UTC−6, sin horario de verano) */
  function svNow() {
    var d;
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/El_Salvador', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var g = function (k) { var p = parts.find(function (x) { return x.type === k; }); return p ? p.value : ''; };
      var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
      var H = Number(g('hour')) % 24, M = Number(g('minute'));
      return { day: wd, h: H + M / 60, H: H, M: M };
    } catch (e) {
      d = new Date(Date.now() + (new Date().getTimezoneOffset() - 360) * 60000);
      return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60, H: d.getHours(), M: d.getMinutes() };
    }
  }
  function clock(H, M) { var p = H >= 12 ? 'p.m.' : 'a.m.'; return (H % 12 || 12) + ':' + (M < 10 ? '0' : '') + M + ' ' + p; }
  function renderHours() {
    var now = svNow(), tb = document.querySelector('#hoursTable tbody'), rows = '';
    var cap = function (d) { var n = DAYS[lang][d]; return n.charAt(0).toUpperCase() + n.slice(1); };
    [[1, 4], [5, 6], [0, 0]].forEach(function (g) {
      var d = g[0], r = HOURS[d];
      var today = g[0] <= g[1] ? (now.day >= g[0] && now.day <= g[1]) : now.day === g[0];
      var name = g[0] === g[1] ? cap(g[0]) : cap(g[0]) + ' – ' + cap(g[1]);
      rows += '<tr' + (today ? ' class="is-today" ' : ' ') + '><th scope="row"' + (today ? ' data-today="' + esc(t('hours.today')) + '"' : '') + '>' + name + '</th>' +
        '<td' + (r ? '' : ' class="closed"') + '>' + (r ? hh(r[0]) + ' – ' + hh(r[1]) : esc(t('hours.closed'))) + '</td></tr>';
    });
    tb.innerHTML = rows;
    var st = document.getElementById('openStatus'), r = HOURS[now.day];
    st.classList.remove('is-open', 'is-closed');
    if (r && now.h >= r[0] && now.h < r[1]) {
      st.textContent = fmt(t('hours.openUntil'), { t: hh(r[1]) }); st.classList.add('is-open');
    } else {
      var d = now.day, add = 0;
      if (r && now.h < r[0]) add = 0; else { do { d = (d + 1) % 7; add++; } while (!HOURS[d] && add < 8); }
      var when = add === 0 ? t('hours.todayWord') : add === 1 ? t('hours.tomorrow') : (lang === 'es' ? 'el ' : 'on ') + DAYS[lang][d];
      st.textContent = fmt(t('hours.opensAt'), { d: when, t: hh(HOURS[d][0]) }); st.classList.add('is-closed');
    }
  }

  /* ------------------------------------------------------------------
     Día y hora del pedido: calendario con los días sin atención bloqueados
     y horas (cada 30 min) según el horario del día elegido.
  ------------------------------------------------------------------ */
  var MONTHS = {
    es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  var WEEK = { es: ['L', 'M', 'M', 'J', 'V', 'S', 'D'], en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] };
  var BOOK_DAYS = 30, LEAD_MIN = 30, STEP_MIN = 30;
  var dayBtn = document.getElementById('fDay'), dayTxt = document.getElementById('fDayTxt');
  var timeSel = document.getElementById('fTime'), cal = document.getElementById('cal');
  var calGrid = document.getElementById('calGrid'), calMonth = document.getElementById('calMonth');
  var pickedDay = null, calView = null;
  function svToday() {
    try {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/El_Salvador', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date());
      var g = function (k) { return Number(p.find(function (x) { return x.type === k; }).value); };
      return Date.UTC(g('year'), g('month') - 1, g('day'));
    } catch (e) { var d = new Date(Date.now() - 6 * 3600000); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); }
  }
  var DAY_MS = 86400000;
  function slotsFor(ts) {
    var r = HOURS[new Date(ts).getUTCDay()], out = [];
    if (!r) return out;
    var from = r[0] * 60, to = r[1] * 60 - STEP_MIN;
    if (ts === svToday()) { var n = svNow(); from = Math.max(from, Math.ceil((n.H * 60 + n.M + LEAD_MIN) / STEP_MIN) * STEP_MIN); }
    for (var m = from; m <= to; m += STEP_MIN) out.push(m);
    return out;
  }
  function dayOpen(ts) { var t0 = svToday(); return ts >= t0 && ts <= t0 + BOOK_DAYS * DAY_MS && slotsFor(ts).length > 0; }
  function dayLabel(ts, lg) {
    var d = new Date(ts);
    return lg === 'es'
      ? DAYS.es[d.getUTCDay()] + ' ' + d.getUTCDate() + ' de ' + MONTHS.es[d.getUTCMonth()]
      : DAYS.en[d.getUTCDay()] + ', ' + MONTHS.en[d.getUTCMonth()] + ' ' + d.getUTCDate();
  }
  function minLabel(m) { return clock(Math.floor(m / 60), m % 60); }
  function dayShort(ts, lg) {
    var d = new Date(ts), dd = d.getUTCDate(), mm = d.getUTCMonth() + 1, p = function (n) { return (n < 10 ? '0' : '') + n; };
    return lg === 'es' ? DAYS.es[d.getUTCDay()] + ' ' + p(dd) + '/' + p(mm) : DAYS.en[d.getUTCDay()] + ' ' + p(mm) + '/' + p(dd);
  }
  /* Límite de hora del día elegido, en minutos: de la apertura (o ahora + 30 min si es hoy) a 30 min antes del cierre */
  function timeLimit() {
    var s = pickedDay ? slotsFor(pickedDay) : [];
    if (!s.length) return null;
    var r = HOURS[new Date(pickedDay).getUTCDay()], from = r[0] * 60;
    if (pickedDay === svToday()) { var n = svNow(); from = Math.max(from, Math.ceil((n.H * 60 + n.M + LEAD_MIN) / 5) * 5); }
    return [from, r[1] * 60 - STEP_MIN];
  }
  function shortLabel(m) { var H = Math.floor(m / 60), M = m % 60; return (H % 12 || 12) + (M ? ':' + (M < 10 ? '0' : '') + M : '') + ' ' + (H >= 12 ? 'p.m.' : 'a.m.'); }
  function toHHMM(m) { var p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(Math.floor(m / 60)) + ':' + p(m % 60); }
  function timeMin() { var v = timeSel.value; if (!/^\d{2}:\d{2}/.test(v)) return null; return Number(v.slice(0, 2)) * 60 + Number(v.slice(3, 5)); }
  function timeOk() { var m = timeMin(), L = timeLimit(); return m != null && !!L && m >= L[0] && m <= L[1]; }
  function timeMsg() {
    var L = timeLimit();
    document.getElementById('fTimeErr').textContent = timeMin() == null || !L ? t('order.timeErr') : fmt(t('order.timeRange'), { a: minLabel(L[0]), b: minLabel(L[1]) });
  }
  function whenText() {
    if (!pickedDay) return '';
    return dayLabel(pickedDay, 'es') + (timeOk() ? ', ' + minLabel(timeMin()) : '');
  }
  function renderTimes() {
    var L = timeLimit(), hint = document.getElementById('fTimeHint');
    timeSel.disabled = !L;
    if (L) { timeSel.min = toHHMM(L[0]); timeSel.max = toHHMM(L[1]); hint.textContent = fmt(t('order.timeHint'), { a: shortLabel(L[0]), b: shortLabel(L[1]) }); }
    else { timeSel.removeAttribute('min'); timeSel.removeAttribute('max'); hint.textContent = t('order.timeFirst'); }
    hint.classList.toggle('is-off', !L);
    timeMsg();
    if (timeSel.value && timeSel.closest('.field').classList.contains('has-error')) setError(timeSel, !timeOk());
  }
  function renderCal() {
    var t0 = svToday(), first = new Date(calView), y = first.getUTCFullYear(), mo = first.getUTCMonth();
    calMonth.textContent = (lang === 'es' ? MONTHS.es[mo].charAt(0).toUpperCase() + MONTHS.es[mo].slice(1) : MONTHS.en[mo]) + ' ' + y;
    document.getElementById('calWeek').innerHTML = WEEK[lang].map(function (w) { return '<span>' + w + '</span>'; }).join('');
    var lead = (first.getUTCDay() + 6) % 7, days = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate(), html = '';
    for (var i = 0; i < lead; i++) html += '<span></span>';
    for (var d = 1; d <= days; d++) {
      var ts = Date.UTC(y, mo, d), ok = dayOpen(ts), cls = 'cal__day' + (ts === t0 ? ' is-today' : '') + (ts === pickedDay ? ' is-picked' : '');
      html += '<button type="button" class="' + cls + '" data-ts="' + ts + '"' + (ok ? '' : ' disabled') +
        ' aria-label="' + esc(dayLabel(ts, lang) + (ok ? '' : ' (' + t('cal.closed') + ')')) + '"' + (ts === pickedDay ? ' aria-pressed="true"' : '') + '>' + d + '</button>';
    }
    calGrid.innerHTML = html;
    var minMonth = Date.UTC(new Date(t0).getUTCFullYear(), new Date(t0).getUTCMonth(), 1);
    var maxD = new Date(t0 + BOOK_DAYS * DAY_MS), maxMonth = Date.UTC(maxD.getUTCFullYear(), maxD.getUTCMonth(), 1);
    document.getElementById('calPrev').disabled = calView <= minMonth;
    document.getElementById('calNext').disabled = calView >= maxMonth;
  }
  function renderWhen() {
    if (pickedDay && !dayOpen(pickedDay)) pickedDay = null;
    dayTxt.textContent = pickedDay ? dayShort(pickedDay, lang) : t('order.dayPh');
    dayBtn.classList.toggle('is-empty', !pickedDay);
    renderTimes();
    if (!cal.hidden) renderCal();
    markOk();
  }
  function openCal() {
    var base = pickedDay || svToday(), b = new Date(base);
    calView = Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 1);
    renderCal(); cal.hidden = false; dayBtn.setAttribute('aria-expanded', 'true');
    var f = calGrid.querySelector('.is-picked') || calGrid.querySelector('.cal__day:not([disabled])');
    if (f) f.focus();
  }
  function closeCal(refocus) { if (cal.hidden) return; cal.hidden = true; dayBtn.setAttribute('aria-expanded', 'false'); if (refocus) dayBtn.focus(); }
  dayBtn.addEventListener('click', function () { cal.hidden ? openCal() : closeCal(); });
  document.getElementById('calPrev').addEventListener('click', function () { var v = new Date(calView); calView = Date.UTC(v.getUTCFullYear(), v.getUTCMonth() - 1, 1); renderCal(); });
  document.getElementById('calNext').addEventListener('click', function () { var v = new Date(calView); calView = Date.UTC(v.getUTCFullYear(), v.getUTCMonth() + 1, 1); renderCal(); });
  calGrid.addEventListener('click', function (e) {
    var b = e.target.closest('.cal__day'); if (!b || b.disabled) return;
    var ts = Number(b.getAttribute('data-ts')), changed = ts !== pickedDay;
    pickedDay = ts;
    renderWhen(); closeCal(false);
    if (dayBtn.closest('.field').classList.contains('has-error')) setError(dayBtn, false);
    timeSel.focus(); updatePreview();
  });
  calGrid.addEventListener('keydown', function (e) {
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!step) return;
    e.preventDefault();
    var all = [].slice.call(calGrid.querySelectorAll('.cal__day')), i = all.indexOf(document.activeElement);
    for (var k = i + step; k >= 0 && k < all.length; k += step) { if (!all[k].disabled) { all[k].focus(); return; } }
  });
  cal.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeCal(true); } });
  document.addEventListener('click', function (e) { if (!cal.hidden && !cal.contains(e.target) && !dayBtn.contains(e.target)) closeCal(false); });
  /* La hora se escribe; si queda fuera del límite se avisa en el momento y no deja enviar hasta corregirla */
  function checkTime(strict) {
    timeMsg();
    var bad = timeSel.value ? !timeOk() : (strict ? true : false);
    if (bad || timeSel.closest('.field').classList.contains('has-error')) setError(timeSel, bad);
    updatePreview();
  }
  timeSel.addEventListener('input', function () { if (timeMin() != null) checkTime(false); });
  timeSel.addEventListener('change', function () { checkTime(false); });
  timeSel.addEventListener('blur', function () { if (timeSel.value) checkTime(false); });

  /* ------------------------------------------------------------------
     Idioma
  ------------------------------------------------------------------ */
  function applyLang(animate) {
    root.lang = lang;
    document.title = t('title');
    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) { n.placeholder = t(n.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    [renderMenu, renderCart, renderHours, renderWhen, updateFab].forEach(function (fn) { try { fn(); } catch (err) { if (window.console) console.error(err); } });
    if (typeof renderQuotes === 'function') renderQuotes();
    document.querySelectorAll('.gal__btn').forEach(function (b, i, all) { b.setAttribute('aria-label', fmt(t('lb.photo'), { n: i + 1, t: all.length })); });
    if (typeof updateFades === 'function') updateFades();
  }
  document.getElementById('langBtn').addEventListener('click', function () {
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('bc-lang', lang); } catch (e) {}
    var nodes = document.querySelectorAll('[data-i18n]');
    if (reduceMQ.matches) { applyLang(); return; }
    nodes.forEach(function (n) { n.classList.add('is-swapping'); });
    setTimeout(function () {
      applyLang();
      requestAnimationFrame(function () { nodes.forEach(function (n) { n.classList.remove('is-swapping'); }); });
    }, 140);
  });

  /* ------------------------------------------------------------------
     Barra superior, apariciones y parallax
  ------------------------------------------------------------------ */
  var topbar = document.querySelector('.topbar');
  var parallaxEls = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var ticking = false, vh = window.innerHeight;

  function frame() {
    ticking = false;
    var y = window.scrollY;
    topbar.classList.toggle('is-scrolled', y > 40);
    /* Parallax decorativo activo siempre, a pedido del negocio, aunque el equipo pida menos movimiento. */
    for (var i = 0; i < parallaxEls.length; i++) {
      var el = parallaxEls[i], box = (el.closest('.band__media, .beat__img, .hero__logo') || el.parentElement).getBoundingClientRect();
      if (box.bottom < -100 || box.top > vh + 100) continue;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
      var center = box.top + box.height / 2 - vh / 2;
      var rot = parseFloat(el.getAttribute('data-rotate')) || 0;
      el.style.transform = 'translate3d(0,' + (center * -speed).toFixed(1) + 'px,0)' + (rot ? ' rotate(' + (center * rot).toFixed(1) + 'deg)' : '');
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { vh = window.innerHeight; onScroll(); }, { passive: true });
  reduceMQ.addEventListener && reduceMQ.addEventListener('change', function () {
    parallaxEls.forEach(function (el) { el.style.transform = ''; }); onScroll();
  });

  if ('IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); rio.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { rio.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Entrada de la portada: el logo guía, el resto lo sigue en ola */
  var hero = document.querySelector('.hero');
  var seq = [
    ['.hero__mark', 0, 16], ['.hero__name', 110, 12], ['.hero__tag', 190, 8],
    ['.hero__deco', 260, 8], ['.rating', 330, 6], ['.hero__actions', 380, 6]
  ];
  seq.forEach(function (s) {
    var el = hero.querySelector(s[0]); if (!el) return;
    el.setAttribute('data-enter', ''); el.style.setProperty('--d', s[1] + 'ms'); el.style.setProperty('--y', s[2] + 'px');
  });
  requestAnimationFrame(function () { hero.classList.add('is-in'); });

  /* Inicio */
  /* ------------------------------------------------------------------
     Barra de categorías: difuminado solo donde hay más contenido
  ------------------------------------------------------------------ */
  function updateFades() {
    var tr = catsTrack, max = tr.scrollWidth - tr.clientWidth;
    tr.classList.toggle('fade-l', tr.scrollLeft > 4);
    tr.classList.toggle('fade-r', tr.scrollLeft < max - 4);
  }
  catsTrack.addEventListener('scroll', updateFades, { passive: true });
  window.addEventListener('resize', updateFades, { passive: true });

  /* ------------------------------------------------------------------
     Menú lateral
  ------------------------------------------------------------------ */
  var drawer = document.getElementById('drawer'), menuBtn = document.getElementById('menuBtn');
  function openDrawer() { if (drawer.open) return; drawer.classList.remove('is-closing'); drawer.showModal(); menuBtn.setAttribute('aria-expanded', 'true'); }
  function closeDrawer(after) {
    if (!drawer.open) { if (after) after(); return; }
    menuBtn.setAttribute('aria-expanded', 'false');
    if (reduceMQ.matches) { drawer.close(); if (after) after(); return; }
    drawer.classList.add('is-closing');
    var done = false, fin = function () { if (done) return; done = true; drawer.classList.remove('is-closing'); drawer.close(); if (after) after(); };
    drawer.querySelector('.drawer__panel').addEventListener('transitionend', fin, { once: true });
    setTimeout(fin, 260);
  }
  menuBtn.addEventListener('click', openDrawer);
  document.getElementById('drawerClose').addEventListener('click', function () { closeDrawer(); });
  drawer.addEventListener('click', function (e) { if (e.target === drawer) closeDrawer(); });
  drawer.addEventListener('cancel', function (e) { e.preventDefault(); closeDrawer(function () { menuBtn.focus(); }); });
  drawer.querySelectorAll('.drawer__nav a, .drawer__brand').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(a.getAttribute('href'));
      drawer.classList.remove('is-closing'); drawer.close(); menuBtn.setAttribute('aria-expanded', 'false');
      if (a.getAttribute('href') === '#inicio') toTop();
      else if (target) target.scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------
     Visor de la galería
  ------------------------------------------------------------------ */
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCount = document.getElementById('lbCount');
  var galBtns = [].slice.call(document.querySelectorAll('.gal__btn')), lbIndex = 0, lbOpener = null;
  var GAL = galBtns.map(function (b) { var im = b.querySelector('img'); return { src: im.getAttribute('src'), alt: im.getAttribute('alt') }; });
  function lbShow(i, dir) {
    lbIndex = (i + GAL.length) % GAL.length;
    var g = GAL[lbIndex];
    var swap = function () { lbImg.src = g.src; lbImg.alt = g.alt; lbImg.classList.remove('is-swapping'); lbImg.style.transform = ''; };
    if (dir && !reduceMQ.matches) { lbImg.classList.add('is-swapping'); setTimeout(swap, 120); } else swap();
    lbCount.textContent = (lbIndex + 1) + ' / ' + GAL.length;
  }
  galBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { lbOpener = b; lbShow(i); lb.showModal(); });
  });
  function lbClose() { lb.close(); if (lbOpener) lbOpener.focus(); }
  document.getElementById('lbClose').addEventListener('click', lbClose);
  document.getElementById('lbPrev').addEventListener('click', function () { lbShow(lbIndex - 1, -1); });
  document.getElementById('lbNext').addEventListener('click', function () { lbShow(lbIndex + 1, 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.id === 'lbStage') lbClose(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1, 1);
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1, -1);
  });
  /* Deslizar para cambiar de foto: sigue al dedo y decide por distancia o velocidad */
  (function () {
    var x0 = 0, t0 = 0, dx = 0, active = false, id = null;
    var stage = document.getElementById('lbStage');
    stage.addEventListener('pointerdown', function (e) {
      if (e.target !== lbImg || active) return;
      active = true; id = e.pointerId; x0 = e.clientX; t0 = Date.now(); dx = 0;
      lbImg.setPointerCapture(id); lbImg.style.transition = 'none';
    });
    stage.addEventListener('pointermove', function (e) {
      if (!active || e.pointerId !== id) return;
      dx = e.clientX - x0; lbImg.style.transform = 'translateX(' + dx + 'px)';
    });
    function end(e) {
      if (!active || e.pointerId !== id) return;
      active = false; lbImg.style.transition = '';
      var v = Math.abs(dx) / Math.max(1, Date.now() - t0);
      if (Math.abs(dx) > 70 || (v > 0.4 && Math.abs(dx) > 20)) lbShow(lbIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      else lbImg.style.transform = '';
    }
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  })();

  /* ------------------------------------------------------------------
     Carrusel de opiniones (solo con reseñas reales)
  ------------------------------------------------------------------ */
  function renderQuotes() {
    var box = document.getElementById('quotes');
    var list = REVIEWS.slice(0, 5), n = list.length;
    if (!n) { box.hidden = true; return; }
    box.hidden = false;
    document.getElementById('quotesNote').hidden = true;
    var track = document.getElementById('quotesTrack'), dots = document.getElementById('quotesDots');
    function card(r, clone) {
      return '<figure class="quote"' + (clone ? ' aria-hidden="true"' : '') + '><figcaption class="quote__by">' + esc(r.by) + '</figcaption>' +
        '<div class="quote__top"><span class="stars" style="--rate:5" role="img" aria-label="' + esc(t('rev.five')) + '"></span></div>' +
        '<blockquote class="quote__text">“' + esc(r[lang] || r.es) + '”</blockquote></figure>';
    }
    /* Tres copias seguidas: se empieza en la del medio y, al detenerse en una copia
       de los extremos, se salta sin animación a la tarjeta equivalente del medio. */
    var html = '';
    for (var k = 0; k < 3; k++) list.forEach(function (r) { html += card(r, k !== 1); });
    track.innerHTML = html;
    dots.innerHTML = list.map(function (_, i) { return '<span' + (i ? '' : ' class="is-on"') + '></span>'; }).join('');
    var cards = track.children;
    function nearest() {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      for (var i = 0; i < cards.length; i++) { var c = cards[i], d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } }
      return best;
    }
    function centerOn(i) { var c = cards[i]; track.scrollLeft = c.offsetLeft + c.offsetWidth / 2 - track.clientWidth / 2; }
    function settle() {
      var i = nearest();
      if (i < n || i >= 2 * n) {
        var snap = track.style.scrollSnapType; track.style.scrollSnapType = 'none';
        centerOn(n + (i % n));
        track.style.scrollSnapType = snap;
      }
    }
    requestAnimationFrame(function () { centerOn(n); });
    var timer;
    track.onscroll = function () {
      var i = nearest() % n;
      [].forEach.call(dots.children, function (d, j) { d.classList.toggle('is-on', j === i); });
      clearTimeout(timer); timer = setTimeout(settle, 140);
    };
    if ('onscrollend' in window) track.onscrollend = function () { clearTimeout(timer); settle(); };
    if (!box.dataset.rs) { box.dataset.rs = '1'; window.addEventListener('resize', function () { centerOn(n + nearest() % n); }, { passive: true }); }
    /* Flechas de escritorio: avanzan una opinión; el salto infinito lo resuelve settle() */
    [].forEach.call(box.querySelectorAll('.quotes__nav'), function (b) {
      b.onclick = function () {
        var i = nearest() + parseInt(b.getAttribute('data-dir'), 10), c = cards[i];
        if (!c) return;
        track.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - track.clientWidth / 2, behavior: reduceMQ.matches ? 'auto' : 'smooth' });
      };
    });
  }

  /* Volver al inicio: logo de la barra y enlace Inicio del menú lateral */
  function toTop() { window.scrollTo({ top: 0, behavior: reduceMQ.matches ? 'auto' : 'smooth' }); }
  document.querySelector('.topbar__brand').addEventListener('click', function (e) { e.preventDefault(); toTop(); });
  document.querySelectorAll('.topbar__nav a[href="#inicio"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); toTop(); }); });

  applyLang(false);
  updateFades();
  setInterval(renderHours, 30000);
  frame();
})();
