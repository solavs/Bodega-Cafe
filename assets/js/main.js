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
      'nav.menu': 'Menú', 'nav.visit': 'Visítenos',
      'lang.aria': 'Cambiar idioma a inglés',
      'hero.tag': 'Ven, crea y disfruta',
      'hero.line': 'Un cafecito bien hecho y un rincón tranquilo para quedarse, en pleno Paseo El Carmen.',
      'hero.google': 'en Google',
      'hero.cta': 'Ver el menú', 'hero.cta2': 'Cómo llegar',
      'band.title': 'Hecho con calma, taza por taza',
      'band.body': 'Del grano a su mesa: espresso, filtrados y bebidas frías, con algo dulce para acompañar.',
      'menu.title': 'Menú',
      'menu.notice': 'Menú y precios de muestra para esta vista previa; se reemplazan por el menú real.',
      'menu.catsAria': 'Categorías del menú',
      'menu.add': 'Agregar al pedido', 'menu.added': 'Agregado: ',
      'menu.empty': 'Pronto agregaremos productos en esta categoría.',
      'menu.house': 'De la casa',
      'exp.title': 'La experiencia',
      'exp.lead': 'Su frase lo dice todo. Así se vive un rato en Bodega Café.',
      'exp.w1': 'Ven', 'exp.t1': 'Sin prisa. Un paseo por El Carmen, una mesa y el primer sorbo del día.',
      'exp.w2': 'Crea', 'exp.t2': 'Traiga su libreta, su proyecto o su plática pendiente. Aquí el tiempo rinde.',
      'exp.w3': 'Disfruta', 'exp.t3': 'En familia, con amigos o a solas. Un buen café se comparte… o se queda todo para usted.',
      'rev.title': 'Lo que dicen sus clientes',
      'rev.src': 'Calificación en Google',
      'rev.body': 'Una calificación así se gana taza por taza. Lea las opiniones completas, tal como las escribieron sus clientes.',
      'rev.cta': 'Leer opiniones en Google',
      'order.title': 'Pida o reserve por WhatsApp',
      'order.lead': 'Agregue productos desde el menú con el botón +, complete sus datos y le armamos el mensaje listo para enviar.',
      'order.typeLabel': '¿Qué desea hacer?',
      'order.pickup': 'Pedido para recoger', 'order.table': 'Reservar mesa', 'order.ask': 'Consulta',
      'order.cart': 'Su pedido',
      'order.empty': 'Aún no ha agregado productos. Puede hacerlo desde el menú.',
      'order.total': 'Total aproximado',
      'order.name': 'Su nombre', 'order.nameErr': 'Escriba su nombre para saber a quién atender.',
      'order.people': 'Personas', 'order.when': 'Día y hora', 'order.whenPh': 'Ej.: sábado, 4 p.m.',
      'order.note': 'Nota (opcional)', 'order.notePh': 'Ej.: leche deslactosada, sin azúcar…',
      'order.preview': 'Así se verá su mensaje',
      'order.send': 'Enviar por WhatsApp',
      'order.less': 'Quitar uno', 'order.more': 'Agregar uno',
      'visit.title': 'Cómo llegar',
      'visit.s1': 'Llegue al centro de Santa Tecla y busque el Paseo El Carmen, la calle peatonal junto a la Iglesia El Carmen.',
      'visit.s2': 'Camine por el paseo hasta Plaza Castellar.',
      'visit.s3': 'Busque el local #9: ahí le espera su cafecito.',
      'visit.tip': 'Consejo: los fines de semana el paseo se llena; si viene en carro, llegue con tiempo para parquear.',
      'visit.apple': 'Mapas de Apple',
      'hours.title': 'Horario', 'hours.caption': 'Horario de atención',
      'hours.today': 'Hoy', 'hours.closed': 'Cerrado',
      'hours.openUntil': 'Abierto ahora · cierra a las {t}',
      'hours.opensAt': 'Cerrado ahora · abre {d} a las {t}',
      'hours.todayWord': 'hoy', 'hours.tomorrow': 'mañana',
      'foot.photos': 'Fotos ilustrativas de Unsplash (Licencia Unsplash); se reemplazan por fotos propias del local.',
      'foot.creditsLink': 'Créditos de fotos y fuentes',
      'foot.fonts': 'Tipografías Gloock y Montserrat (SIL Open Font License). Logo © Bodega Café.',
      'foot.by': 'Vista previa preparada por Solavs',
      'fab.aria': 'Escribir por WhatsApp',
      'msg.hello': '¡Hola, Bodega Café! Le escribe {n}.',
      'msg.helloAnon': '¡Hola, Bodega Café!',
      'msg.pickup': 'Quisiera hacer un pedido para recoger.',
      'msg.table': 'Quisiera reservar una mesa.',
      'msg.ask': 'Tengo una consulta.',
      'msg.order': 'Pedido:', 'msg.total': 'Total aproximado: {t}',
      'msg.people': 'Personas: {p}', 'msg.when': 'Día y hora: {w}', 'msg.note': 'Nota: {x}',
      'msg.thanks': '¡Muchas gracias!',
      'msg.fab': '¡Hola, Bodega Café! Quisiera hacer una consulta.',
      'title': 'Bodega Café · Cafetería en el Paseo El Carmen, Santa Tecla'
    },
    en: {
      'skip': 'Skip to menu',
      'nav.menu': 'Menu', 'nav.visit': 'Visit us',
      'lang.aria': 'Switch language to Spanish',
      'hero.tag': 'Come, create and enjoy',
      'hero.line': 'Carefully made coffee and a quiet corner to linger, right on Paseo El Carmen.',
      'hero.google': 'on Google',
      'hero.cta': 'See the menu', 'hero.cta2': 'Get directions',
      'band.title': 'Made slowly, one cup at a time',
      'band.body': 'From bean to table: espresso, pour-overs and cold drinks, with something sweet on the side.',
      'menu.title': 'Menu',
      'menu.notice': 'Sample menu and prices for this preview; they will be replaced with the real menu.',
      'menu.catsAria': 'Menu categories',
      'menu.add': 'Add to order', 'menu.added': 'Added: ',
      'menu.empty': 'Items for this category are coming soon.',
      'menu.house': 'House special',
      'exp.title': 'The experience',
      'exp.lead': 'Their motto says it all. This is what an afternoon at Bodega Café feels like.',
      'exp.w1': 'Come', 'exp.t1': 'No rush. A stroll down El Carmen, a table and the first sip of the day.',
      'exp.w2': 'Create', 'exp.t2': 'Bring your notebook, your project or that long-overdue chat. Time goes further here.',
      'exp.w3': 'Enjoy', 'exp.t3': 'With family, with friends or on your own. Good coffee is for sharing… or keeping all to yourself.',
      'rev.title': 'What customers say',
      'rev.src': 'Google rating',
      'rev.body': 'A rating like this is earned one cup at a time. Read the full reviews, exactly as customers wrote them.',
      'rev.cta': 'Read reviews on Google',
      'order.title': 'Order or book on WhatsApp',
      'order.lead': 'Add items from the menu with the + button, fill in your details and we will put the message together, ready to send.',
      'order.typeLabel': 'What would you like to do?',
      'order.pickup': 'Pick-up order', 'order.table': 'Book a table', 'order.ask': 'Ask a question',
      'order.cart': 'Your order',
      'order.empty': 'You haven’t added anything yet. You can do it from the menu.',
      'order.total': 'Approximate total',
      'order.name': 'Your name', 'order.nameErr': 'Please enter your name so we know who to look after.',
      'order.people': 'People', 'order.when': 'Day and time', 'order.whenPh': 'e.g. Saturday, 4 p.m.',
      'order.note': 'Note (optional)', 'order.notePh': 'e.g. lactose-free milk, no sugar…',
      'order.preview': 'Your message will look like this',
      'order.send': 'Send on WhatsApp',
      'order.less': 'Remove one', 'order.more': 'Add one',
      'visit.title': 'Getting here',
      'visit.s1': 'Head to downtown Santa Tecla and find Paseo El Carmen, the pedestrian street by El Carmen Church.',
      'visit.s2': 'Walk along the paseo to Plaza Castellar.',
      'visit.s3': 'Look for unit #9: your coffee is waiting.',
      'visit.tip': 'Tip: the paseo gets busy on weekends; if you drive, allow extra time to park.',
      'visit.apple': 'Apple Maps',
      'hours.title': 'Opening hours', 'hours.caption': 'Opening hours',
      'hours.today': 'Today', 'hours.closed': 'Closed',
      'hours.openUntil': 'Open now · closes at {t}',
      'hours.opensAt': 'Closed now · opens {d} at {t}',
      'hours.todayWord': 'today', 'hours.tomorrow': 'tomorrow',
      'foot.photos': 'Illustrative photos from Unsplash (Unsplash License); to be replaced with the café’s own photos.',
      'foot.creditsLink': 'Photo and font credits',
      'foot.fonts': 'Gloock and Montserrat typefaces (SIL Open Font License). Logo © Bodega Café.',
      'foot.by': 'Preview prepared by Solavs',
      'fab.aria': 'Message us on WhatsApp',
      'msg.hello': 'Hi, Bodega Café! This is {n}.',
      'msg.helloAnon': 'Hi, Bodega Café!',
      'msg.pickup': 'I’d like to place a pick-up order.',
      'msg.table': 'I’d like to book a table.',
      'msg.ask': 'I have a question.',
      'msg.order': 'Order:', 'msg.total': 'Approximate total: {t}',
      'msg.people': 'People: {p}', 'msg.when': 'Day and time: {w}', 'msg.note': 'Note: {x}',
      'msg.thanks': 'Thank you!',
      'msg.fab': 'Hi, Bodega Café! I have a question.',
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
     Estado
  ------------------------------------------------------------------ */
  var lang = root.lang === 'en' ? 'en' : 'es';
  var cart = {}; // id -> qty
  try { cart = JSON.parse(sessionStorage.getItem('bc-cart') || '{}') || {}; } catch (e) { cart = {}; }

  function t(k) { return (T[lang] && T[lang][k]) || T.es[k] || k; }
  function fmt(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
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

  /* ------------------------------------------------------------------
     Render del menú
  ------------------------------------------------------------------ */
  var catsTrack = document.getElementById('catsTrack');
  var menuList = document.getElementById('menuList');

  function renderMenu() {
    var chips = '', html = '';
    MENU.forEach(function (c) {
      chips += '<button class="chip" type="button" data-cat="' + c.id + '" title="' + esc(c[lang]) + '">' + esc(c[lang]) + '</button>';
      html += '<section class="cat" id="cat-' + c.id + '" aria-labelledby="h-' + c.id + '">' +
        '<div class="cat__head"><span class="cat__bean">' + BEAN + '</span><h3 class="cat__title" id="h-' + c.id + '">' + esc(c[lang]) + '</h3></div>';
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
              '<div class="item__foot"><p class="item__price">' + money(it.price) + '</p>' + (it.house ? '<span class="tag">' + esc(t('menu.house')) + '</span>' : '') + '</div>' +
            '</div>' +
            '<button class="add' + (cart[it.id] ? ' is-added' : '') + '" type="button" data-add="' + it.id + '" aria-label="' + esc(t('menu.add') + ': ' + name) + '">' + PLUS + '</button>' +
            '</li>';
        });
        html += '</ul>';
      }
      html += '</section>';
    });
    catsTrack.innerHTML = chips;
    menuList.innerHTML = html;
    setActiveChip(activeCat || (MENU[0] && MENU[0].id), false);
    observeCats();
  }

  /* Chips: tocar lleva a la categoría; el scroll actualiza el chip activo */
  var activeCat = null, catIO = null, chipScrollLock = 0;
  function setActiveChip(id, scrollChip) {
    activeCat = id;
    var chips = catsTrack.querySelectorAll('.chip');
    chips.forEach(function (ch) {
      var on = ch.getAttribute('data-cat') === id;
      if (on) ch.setAttribute('aria-current', 'true'); else ch.removeAttribute('aria-current');
      if (on && scrollChip) {
        var tr = catsTrack, left = ch.offsetLeft - (tr.clientWidth - ch.offsetWidth) / 2;
        tr.scrollTo({ left: left, behavior: reduceMQ.matches ? 'auto' : 'smooth' });
      }
    });
  }
  catsTrack.addEventListener('click', function (e) {
    var ch = e.target.closest('.chip'); if (!ch) return;
    var id = ch.getAttribute('data-cat'), sec = document.getElementById('cat-' + id);
    setActiveChip(id, true);
    chipScrollLock = Date.now() + 700;
    if (sec) sec.scrollIntoView({ behavior: reduceMQ.matches ? 'auto' : 'smooth', block: 'start' });
  });
  function observeCats() {
    if (catIO) catIO.disconnect();
    if (!('IntersectionObserver' in window)) return;
    catIO = new IntersectionObserver(function (entries) {
      if (Date.now() < chipScrollLock) return;
      entries.forEach(function (en) {
        if (en.isIntersecting) setActiveChip(en.target.id.replace('cat-', ''), true);
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    menuList.querySelectorAll('.cat').forEach(function (s) { catIO.observe(s); });
  }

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
    var b = e.target.closest('[data-add]'); if (!b) return;
    var id = b.getAttribute('data-add'), it = findItem(id); if (!it) return;
    cart[id] = (cart[id] || 0) + 1;
    b.classList.add('is-added');
    saveCart(); renderCart();
    toast(t('menu.added') + it[lang][0] + ' ×' + cart[id]);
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
    if (!cart[id]) {
      delete cart[id];
      var addBtn = menuList.querySelector('[data-add="' + id + '"]'); if (addBtn) addBtn.classList.remove('is-added');
    }
    saveCart(); renderCart();
  });

  var form = document.getElementById('orderForm'), preview = document.getElementById('msgPreview');
  function buildMessage() {
    var fd = new FormData(form);
    var name = (fd.get('name') || '').toString().trim();
    var type = fd.get('type') || 'pickup';
    var people = (fd.get('people') || '').toString().trim();
    var when = (fd.get('when') || '').toString().trim();
    var note = (fd.get('note') || '').toString().trim();
    var lines = [];
    lines.push(name ? fmt(t('msg.hello'), { n: name }) : t('msg.helloAnon'));
    lines.push(t('msg.' + type));
    var list = cartEntries();
    if (list.length) {
      var total = 0;
      lines.push('', t('msg.order'));
      list.forEach(function (x) { total += x.it.price * x.q; lines.push('• ' + x.q + ' × ' + x.it[lang][0] + ' (' + money(x.it.price * x.q) + ')'); });
      lines.push(fmt(t('msg.total'), { t: money(total) }));
    }
    var extra = [];
    if (type === 'table' && people) extra.push(fmt(t('msg.people'), { p: people }));
    if (when) extra.push(fmt(t('msg.when'), { w: when }));
    if (note) extra.push(fmt(t('msg.note'), { x: note }));
    if (extra.length) lines.push(''), lines.push.apply(lines, extra);
    lines.push('', t('msg.thanks'));
    return lines.join('\n');
  }
  function updatePreview() { preview.textContent = buildMessage(); }
  function syncPeople() {
    var isTable = form.querySelector('input[name="type"]:checked').value === 'table';
    document.getElementById('fPeople').closest('.field').hidden = !isTable;
  }
  form.addEventListener('input', function (e) {
    if (e.target.name === 'name' && e.target.value.trim()) e.target.closest('.field').classList.remove('has-error');
    syncPeople(); updatePreview();
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nameEl = document.getElementById('fName');
    if (!nameEl.value.trim()) {
      var f = nameEl.closest('.field'); f.classList.add('has-error');
      nameEl.setAttribute('aria-describedby', 'fNameErr'); nameEl.setAttribute('aria-invalid', 'true');
      nameEl.focus();
      return;
    }
    nameEl.removeAttribute('aria-invalid');
    var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(buildMessage());
    window.open(url, '_blank', 'noopener');
  });

  var fab = document.getElementById('waFab');
  function updateFab() { fab.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t('msg.fab')); }

  /* ------------------------------------------------------------------
     Horario (hora de El Salvador, UTC−6)
  ------------------------------------------------------------------ */
  var HOURS = { 0: null, 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [10, 19], 6: [10, 19] };
  var DAYS = { es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  function hh(h) {
    var p = h >= 12 ? 'p.m.' : 'a.m.', x = h % 12 || 12;
    return x + ' ' + p;
  }
  function svNow() {
    var d = new Date(Date.now() + (new Date().getTimezoneOffset() - 360) * 60000); // UTC−6
    return { day: d.getDay(), h: d.getHours() + d.getMinutes() / 60 };
  }
  function renderHours() {
    var now = svNow(), tb = document.querySelector('#hoursTable tbody'), rows = '';
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var r = HOURS[d], today = d === now.day;
      var name = DAYS[lang][d]; name = name.charAt(0).toUpperCase() + name.slice(1);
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
     Idioma
  ------------------------------------------------------------------ */
  function applyLang(animate) {
    root.lang = lang;
    document.title = t('title');
    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) { n.placeholder = t(n.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    renderMenu(); renderCart(); renderHours(); updateFab();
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
    if (reduceMQ.matches) return;
    for (var i = 0; i < parallaxEls.length; i++) {
      var el = parallaxEls[i], box = (el.closest('.band__media, .beat__img, .hero__mark') || el.parentElement).getBoundingClientRect();
      if (box.bottom < -100 || box.top > vh + 100) continue;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
      var center = box.top + box.height / 2 - vh / 2;
      el.style.transform = 'translate3d(0,' + (center * -speed).toFixed(1) + 'px,0)';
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
    ['.hero__line', 260, 8], ['.rating', 330, 6], ['.hero__actions', 380, 6]
  ];
  seq.forEach(function (s) {
    var el = hero.querySelector(s[0]); if (!el) return;
    el.setAttribute('data-enter', ''); el.style.setProperty('--d', s[1] + 'ms'); el.style.setProperty('--y', s[2] + 'px');
  });
  requestAnimationFrame(function () { hero.classList.add('is-in'); });

  /* Inicio */
  applyLang(false);
  syncPeople();
  frame();
})();
