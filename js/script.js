console.log("Script LOTR cargado correctamente ⚔️");

/* ==========================================
   REPRODUCTOR DE MÚSICA
========================================== */

const songs = [
    {
        title: "Concerning Hobbits",
        src: "audio/concerning-hobbits.mp3"
    },
    {
        title: "The Shire",
        src: "audio/the-shire.mp3"
    },
    {
        title: "The Bridge of Khazad-dûm",
        src: "audio/the-bridge-of-khazad-dum.mp3"
    }
];

const music = document.getElementById("bg-music");
const playBtn = document.getElementById("play-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const songTitle = document.getElementById("song-title");

if (music && playBtn && nextBtn && prevBtn && songTitle) {

    let currentSong = 0;

    function loadSong(index) {
        music.src = songs[index].src;
        songTitle.textContent = songs[index].title;
    }

    loadSong(currentSong);

    playBtn.addEventListener("click", () => {

        if (music.paused) {
            music.play();
            playBtn.innerHTML = "⏸";
        } else {
            music.pause();
            playBtn.innerHTML = "▶";
        }

    });

    nextBtn.addEventListener("click", () => {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }

        loadSong(currentSong);

        music.play();
        playBtn.innerHTML = "⏸";

    });

    prevBtn.addEventListener("click", () => {

        currentSong--;

        if (currentSong < 0) {
            currentSong = songs.length - 1;
        }

        loadSong(currentSong);

        music.play();
        playBtn.innerHTML = "⏸";

    });

    music.addEventListener("ended", () => {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }

        loadSong(currentSong);

        music.play();

    });

}


/* ==========================================
   PARTÍCULAS
========================================== */

if (typeof tsParticles !== "undefined") {

    document.querySelectorAll(".particles").forEach((particleDiv, index) => {

        particleDiv.id = "particles-" + index;

        tsParticles.load("particles-" + index, {

            fullScreen: {
                enable: false
            },

            background: {
                color: "transparent"
            },

            particles: {

                number: {
                    value: 80
                },

                color: {
                    value: "#d4af37"
                },

                shape: {
                    type: "circle"
                },

                opacity: {
                    value: 0.3
                },

                size: {
                    value: { min: 1, max: 4 }
                },

                move: {
                    enable: true,
                    speed: 0.5,
                    outModes: {
                        default: "out"
                    }
                }

            }

        });

    });

}


/* ==========================================
   MENÚ HAMBURGUESA
========================================== */

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-menu");

if (toggle && nav) {

    toggle.addEventListener("click", () => {

        nav.classList.toggle("active");
        toggle.classList.toggle("active");

    });

}

/* ==========================================
   CARRITO
========================================== */

// Cargar carrito guardado
let carritoProductos = JSON.parse(localStorage.getItem("carrito")) || [];

const carrito = document.getElementById("carrito");
const abrirCarrito = document.getElementById("abrir-carrito");
const cerrarCarrito = document.getElementById("cerrar-carrito");

const contenedor = document.getElementById("productos-carrito");
const contador = document.getElementById("contador-carrito");
const total = document.getElementById("total");

// Abrir y cerrar carrito
if (carrito && abrirCarrito && cerrarCarrito) {

    abrirCarrito.addEventListener("click", (e) => {
        e.preventDefault();
        carrito.classList.add("abierto");
    });

    cerrarCarrito.addEventListener("click", () => {
        carrito.classList.remove("abierto");
    });

}

// =======================
// GUARDAR CARRITO
// =======================

function guardarCarrito() {

    localStorage.setItem(
        "carrito",
        JSON.stringify(carritoProductos)
    );

}

// =======================
// ACTUALIZAR CARRITO
// =======================

function actualizarCarrito() {

    contenedor.innerHTML = "";

    let totalCompra = 0;

    if (carritoProductos.length === 0) {

        contenedor.innerHTML = "<p>El carrito está vacío.</p>";

    }

    carritoProductos.forEach(producto => {

        totalCompra += producto.precio * producto.cantidad;

        contenedor.innerHTML += `
            <div class="item-carrito">

                <h4>${producto.nombre}</h4>

                <p>$${producto.precio.toLocaleString()}</p>

                <div class="controles">

                    <button class="menos" data-id="${producto.id}">-</button>

                    <span>${producto.cantidad}</span>

                    <button class="mas" data-id="${producto.id}">+</button>

                    <button class="eliminar" data-id="${producto.id}">
                        🗑
                    </button>

                </div>

            </div>
        `;

    });

    contador.textContent = carritoProductos.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    total.textContent = totalCompra.toLocaleString();

    // BOTÓN +

    document.querySelectorAll(".mas").forEach(btn => {

        btn.onclick = () => {

            const producto = carritoProductos.find(
                p => p.id === btn.dataset.id
            );

            producto.cantidad++;

            actualizarCarrito();

        };

    });

    // BOTÓN -

    document.querySelectorAll(".menos").forEach(btn => {

        btn.onclick = () => {

            const producto = carritoProductos.find(
                p => p.id === btn.dataset.id
            );

            producto.cantidad--;

            if (producto.cantidad <= 0) {

                carritoProductos = carritoProductos.filter(
                    p => p.id !== producto.id
                );

            }

            actualizarCarrito();

        };

    });

    // BOTÓN ELIMINAR

    document.querySelectorAll(".eliminar").forEach(btn => {

        btn.onclick = () => {

            carritoProductos = carritoProductos.filter(
                p => p.id !== btn.dataset.id
            );

            actualizarCarrito();

        };

    });

    guardarCarrito();

}

// =======================
// AGREGAR PRODUCTOS
// =======================

function iniciarBotonesCarrito(){

    const botonesAgregar = document.querySelectorAll(".agregar-carrito");

    botonesAgregar.forEach(boton => {

        boton.addEventListener("click", () => {

            const card = boton.closest(".producto");

            const producto = {

                id: card.dataset.id,
                nombre: card.dataset.nombre,
                precio: Number(card.dataset.precio),
                cantidad: 1

            };

            const existe = carritoProductos.find(
                p => p.id === producto.id
            );

            if (existe) {

                existe.cantidad++;

            } else {

                carritoProductos.push(producto);

            }

            actualizarCarrito();

        });

    });

}

/* ==========================================
    FETCH PRODUCTOS
========================================== */

const productosGrid = document.getElementById("productos-grid");

if (productosGrid) {

    fetch("productos.json")
        .then(res => res.json())
        .then(productos => {

            productos.forEach(producto => {

                productosGrid.innerHTML += `

                <div class="producto"
                    data-id="${producto.id}"
                    data-nombre="${producto.nombre}"
                    data-precio="${producto.precio}">

                    <img src="${producto.imagen}" alt="${producto.nombre}">

                    <h3>${producto.nombre}</h3>

                    <p>${producto.descripcion}</p>

                    <span class="precio">
                        $${producto.precio.toLocaleString()}
                    </span>

                    <button class="agregar-carrito">
                        🛒 Añadir al carrito
                    </button>

                </div>

                `;

            });

            iniciarBotonesCarrito();

        })
        .catch(error => {

            console.error("Error cargando productos:", error);

        });

}

/* ==========================================
   VALIDACIÓN FORMULARIO
========================================== */

const formulario = document.getElementById("form-contacto");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        const nombre = formulario.nombre.value.trim();
        const email = formulario.email.value.trim();
        const mensaje = formulario.mensaje.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nombre === "") {

            e.preventDefault();
            alert("Ingresá tu nombre.");

            return;

        }

        if (!emailRegex.test(email)) {

            e.preventDefault();
            alert("Ingresá un correo electrónico válido.");

            return;

        }

        if (mensaje.length < 10) {

            e.preventDefault();
            alert("El mensaje debe tener al menos 10 caracteres.");

            return;

        }

        alert("¡Mensaje enviado correctamente!");

    });

}