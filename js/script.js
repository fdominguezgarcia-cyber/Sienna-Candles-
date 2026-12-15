 // inicialiar para los iconos de lucide //




         // testimonio activo del carrusel


document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});


  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');




// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');




/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');




  if (!toggleButton || !toggleText || !toggleIcon) return;




  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );




  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
}




/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}




/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  video.pause();




  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }




  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}




// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');




  if (!video) return;




  // Estado inicial del botón.
  updateVideoButton(card, false);




  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });




  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });




  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }



  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});

//MENU DE VELAS SIENNA//

const productossienna = [
    {
      id: 1,
      nombre: "Botanical",
      categoria: "velas",
      image:"img/Botanica.png",
      etiqueta: "Velas",
      descripcion: "Una vela artesanal inspirada en la naturaleza, con delicados detalles botánicos. Ideal para aportar frescura y armonía a cualquier espacio.",
      precio: 189
    },
    {
      id: 2,
      nombre: "Coconut",
      categoria: "velas",
      image:"img/Coconut.png",
      etiqueta: "Velas",
      descripcion: "Déjate envolver por un aroma dulce y tropical a coco. Perfecta para crear una atmósfera cálida, fresca y acogedora.",
      precio: 149
    },
    {
      id: 3,
      nombre: "Rose Garden",
      categoria: "velas",
      image:"img/Rosas.png",
      etiqueta: "Velas",
      descripcion: "Una vela con delicado aroma floral a rosas, inspirada en la belleza y romanticismo de las flores.",
      precio: 109
    },
    {
      id: 4,
      nombre: "Lavander",
      categoria: "velas",
      image:"img/Lavanda.png",
      etiqueta: "Velas",
      descripcion: "Con un delicado aroma a lavanda, esta vela es perfecta para acompañar tus momentos de descanso y crear un ambiente sereno.",
      precio: 159
    },
    {
      id: 5,
      nombre: "Eucalyptus",
      categoria: "velas",
      image:"img/eucalipto.png",
      etiqueta: "Velas",
      descripcion: "Una fragancia fresca y herbal que transforma tu ambiente en un espacio de calma y tranquilidad.",
      precio: 159
    },
    {
      id: 6,
      nombre: "Peach Blossom",
      categoria: "velas",
      image:"img/Peach.png",
      etiqueta: "Velas",
      descripcion: "Una fragancia dulce y frutal inspirada en el durazno. Ideal para llenar tus espacios de una sensación fresca y acogedora.",
      precio: 119
    },

    //KIT//
    {
      id: 7,
      nombre: "Self Care Kit",
      categoria: "kits",
      image:"img/Kit.png",
      etiqueta: "Kits",
      descripcion: "Un conjunto especial para disfrutar de un momento de autocuidado. Ideal para consentirte o sorprender a alguien especia",
      precio: 349
    },
    {
      id: 8,
      nombre: "Serenity Set",
      categoria: "kits",
      image:"img/set especial.jpg",
      etiqueta: "Kits",
      descripcion: "Helado artesanal batido con crema chantilly.",
      precio: 329
    },
    {
      id: 9,
      nombre: "Mini Moments",
      categoria: "kits",
      image:"img/Mini velas.png",
      etiqueta: "Kits",
      descripcion: "Un set de pequeñas velas con diferentes diseños o aromas. Una colección adorable para decorar y regalar.",
      precio: 329
    },
    //Falta//
    {
      id: 10,
      nombre: "Candle Lover Kit",
      categoria: "kits",
      image:"img/kitextra.jpeg",
      etiqueta: "Kits",
      descripcion: "Este kit reúne accesorios elegantes y prácticos para complementar tu experiencia aromática.",
      precio: 229
    },
    {
      id: 11,
      nombre: "Sienna Wax Melts",
      categoria: "kits",
      image:"img/Figuritas.png",
      etiqueta: "Kits",
      descripcion: "Pequeñas piezas de cera aromática para utilizar en quemadores y llenar tus espacios con tus fragancias favoritas.",
      precio: 119
    },
    {
      id: 12,
      nombre: "Sweet Moments",
      categoria: "kits",
      image:"img/romantico.jpg",
      etiqueta: "Kits",
      descripcion: "Combina velas decorativas, pequeños dulces y detalles especiales en una presentación delicada y elegante. Perfecto para sorprender, celebrar y regalar momentos inolvidables.",
      precio: 119
    }

    //PERSONALIZADO//
,
    {
      id: 13,
      nombre: "Twisted Elegance",
      categoria: "personalizados",
      image:"img/Palito.png",
      etiqueta: "Personalizados &amp; Extras",
      descripcion: "Velas alargadas con un diseño retorcido y elegante. El complemento perfecto para una decoración minimalista y sofisticada.",
      precio: 139
    },
    {
      id: 14,
      nombre: "Floral Bloom",
      categoria: "personalizados",
      image:"img/Floral.png",
      etiqueta: "Personalizados &amp; Extras",
      descripcion: "Una vela con diseño de flor que combina delicadeza y elegancia. Un detalle ideal para decorar o regalar.",
      precio: 119
    },
    {
      id: 15,
      nombre: "Sweet Heart",
      categoria: "personalizados",
      image:"img/corazón.jpg",
      etiqueta: "Personalizados &amp; Extras",
      descripcion: "Una pequeña vela en forma de corazón, ideal para regalar, decorar o compartir un detalle lleno de cariño.",
      precio: 119
    },
    {
      id: 16,
      nombre: "Sea Shell",
      categoria: "personalizados",
      image:"img/concha.png",
      etiqueta: "Personalizados &amp; Extras",
      descripcion: "Vela decorativa inspirada en la belleza del mar. Su diseño de concha aporta un toque delicado y original a tus espacios.",
      precio: 119
    },
    {
      id: 17,
      nombre: "Lumière",
      categoria: "personalizados",
      image:"img/Flotantes.png",
      etiqueta: "Personalizados &amp; Extras",
      descripcion: "Velas diseñadas para flotar sobre el agua y crear una decoración sutil, romántica y relajante.",
      precio: 119
    },
    {
      id: 18,
      nombre: "Sienna Initials",
      categoria: "personalizados",
      image:"img/letras.jpg",
      etiqueta: "Personalizados &amp; Extras",
      descripcion: "Velas personalizadas en forma de iniciales, elaboradas con un estilo delicado y artesanal.",
      precio: 149
    }
  ];

  // Filtro para representar //
  const gridProductos = document.getElementById("sienna-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-sienna");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? productossienna
      : productossienna.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/concha.png"; 


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = productossienna.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/concha.png",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por integrarte a SIENNA CANDLES!. Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);
