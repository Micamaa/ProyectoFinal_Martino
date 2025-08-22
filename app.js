let productos = [];
let carrito = [];

fetch("data.json")
  .then(response => response.json())
  .then(data => {
    productos = data;
    mostrarProductos();
  })
  .catch(error => console.error("Error al cargar productos:", error));

function mostrarProductos() {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";

  productos.forEach(producto => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      ${producto.imagen ? `<img src="${producto.imagen}" alt="${producto.nombre}" class="producto-img">` : ''}
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <p>Categoría: ${producto.categoria}</p>
      <button onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
    `;
    contenedor.appendChild(div);
  });
}

function agregarAlCarrito(productoId) {
  const producto = productos.find(p => p.id === productoId);
  carrito.push(producto);
  mostrarCarrito();

  Swal.fire({
    icon: 'success',
    title: 'Producto agregado',
    text: `${producto.nombre} se agregó al carrito`,
    showConfirmButton: false,
    timer: 1200
  });
}

function mostrarCarrito() {
  const contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";

  let totalGeneral = 0;
  let totalSalado = 0;
  let totalDulce = 0;

  carrito.forEach(item => {
    totalGeneral += item.precio;
    if (item.categoria === "Salado") totalSalado += item.precio;
    if (item.categoria === "Dulce") totalDulce += item.precio;

    contenedor.innerHTML += `<p>${item.nombre} - $${item.precio}</p>`;
  });

  const totalesDiv = document.getElementById("totales");
  totalesDiv.innerHTML = `
    <hr>
    <p>Total Salado: $${totalSalado}</p>
    <p>Total Dulce: $${totalDulce}</p>
    <p>Total General: $${totalGeneral}</p>
  `;
}

function vaciarCarrito() {
  carrito = [];
  mostrarCarrito();
}

function finalizarCompra() {
  if (carrito.length === 0) {
    Swal.fire({
      icon: 'info',
      title: 'Carrito vacío',
      text: 'Agregá productos antes de finalizar la compra',
      timer: 1500,
      showConfirmButton: false
    });
    return;
  }

  let totalGeneral = carrito.reduce((acc, item) => acc + item.precio, 0);

  Swal.fire({
    icon: 'success',
    title: 'Compra realizada',
    text: `El total de tu compra es $${totalGeneral}`,
    showConfirmButton: true
  });

  carrito = [];
  mostrarCarrito();
}
