// German Andres Ramirez pedernera
// DNI 32559315
// Email: pederneragerman@gmail.com
// cel: +54 9 11 69534244

// Array / arreglo de producto
const productos = [
  { id: 1, nombre: "Samsung A56", precio: 707664, img: "/samsung-a 56.png" },
  { id: 2, nombre: "Motorola Moto G", precio: 298526, img: "/motorola-moto-g.jpg" },
  { id: 3, nombre: "Samsung S25 FE", precio: 1599000, img: "/samsung- S25 FE.png" },
  { id: 4, nombre: "Samsung A16", precio: 254530, img: "/samsung-a16.png" },
  { id: 5, nombre: "Samsung A54", precio: 515000, img: "/samsung-a54.jpg" },
  { id: 6, nombre: "Xiaomi Redmi A3", precio: 260000, img: "/xiaomi-redmi A3.jpg" },
  { id: 7, nombre: "Xiaomi Redmi Note 14", precio: 340993, img: "/xiaomi-redmi-note-14.jpg" },
  { id: 8, nombre: "iPhone 12", precio: 284166, img: "/iphone 12.jpg" },
  { id: 9, nombre: "iPhone 13", precio: 1408499, img: "/iphone 13.jpg" },
  { id: 10, nombre: "iPhone 16", precio: 2572099, img: "/iphone 16.jpg" }
];

//mediante el localStorage.getItem("carrito") obtengo el carrito guardado en el localStorage
//si no existe ningun carrito guardado, inicializo el carrito como un arreglo vacio
let carrito = JSON.parse(localStorage.getItem("carrito")) || []; 

// ELEMENTOS DEL DOM 
// Asegurarse de que estos elementos existan en el HTML
const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const total = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar-carrito");
const modal = document.getElementById("modal-carrito");
const btnCarrito = document.getElementById("btn-carrito");
const btnCerrar = document.querySelector(".cerrar");

// MOSTRAR PRODUCTOS
// Solo se ejecuta si el contenedor de productos existe (en index.html)
function mostrarProductos() {
  // Agrego una comprobación extra por seguridad
  if (!contenedorProductos) {
    return;
  }
  contenedorProductos.innerHTML = ""; // Limpiar contenedor antes de agregar productos
  productos.forEach(prod => {// Recorro el array de productos
    const div = document.createElement("div");// Creo un div por cada producto
    div.className = "producto";// Le asigno la clase producto
    div.innerHTML = `
      <img src="${prod.img}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>Precio: $${prod.precio}</p>
      <button onclick="agregarAlCarrito(${prod.id})">Agregar</button>
    `;// Agrego el contenido HTML del producto
    contenedorProductos.appendChild(div);// Agrego el div al contenedor de productos
  });
}

// AGREGAR AL CARRITO 
// Agrega un producto al carrito por su id
function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  actualizarCarrito();
}

// ELIMINAR PRODUCTO 
// Elimina un producto del carrito por su indice
function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}

// VACIAR CARRITO
// Vacía todo el carrito
btnVaciar.addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

// ACTUALIZAR CARRITO
// Actualiza la visualización del carrito y el total
function actualizarCarrito() { 
  listaCarrito.innerHTML = "";// Limpio la lista del carrito
  carrito.forEach((prod, index) => {// Recorro el carrito
    const li = document.createElement("li");// Creo un elemento li por cada producto en el carrito
    li.innerHTML = `
      <div class="info-producto">
        <strong>${prod.nombre}</strong>
        <span class="precio">$${prod.precio}</span>
      </div>
      <button class="eliminar-btn" onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;// Agrego el contenido HTML del producto en el carrito
    listaCarrito.appendChild(li);// Agrego el li a la lista del carrito mediante appendChild nos indica que es un nodo hijo del elemento padre listaCarrito
  });

  const totalCompra = carrito.reduce((acc, prod) => acc + prod.precio, 0);//atraves del metodo reduce sumo los precios de los productos en el carrito
  total.textContent = `$${totalCompra}`;

  localStorage.setItem("carrito", JSON.stringify(carrito)); // mediante localStorage.setItem guardo el carrito en el localStorage como una cadena JSON que representa el arreglo carrito
}

// MODAL
// Validar que los botones existan antes de asignarles eventos
// (El modal y el botón de carrito deben estar en todas las páginas)
if (btnCarrito) {
  btnCarrito.onclick = () => (modal.style.display = "flex"); // Al hacer clic en el botón del carrito, se muestra el modal
}
if (btnCerrar) {
  btnCerrar.onclick = () => (modal.style.display = "none");
}
if (modal) {
  window.onclick = (event) => {
    if (event.target === modal) modal.style.display = "none";
  };
}


// INICIO
// Solo ejecutar mostrarProductos() si el contenedor existe (en index.html)
if (contenedorProductos) {
  mostrarProductos();
}

// El carrito se actualiza en todas las páginas por donde navegamos
actualizarCarrito();