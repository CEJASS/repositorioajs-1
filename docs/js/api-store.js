// URLs de la API
const API_URL = 'https://fakestoreapi.com/products';

// Referencias a elementos del DOM
const catalogoElement = document.getElementById('catalogo');
const ofertasElement = document.getElementById('ofertas');
const carruselElement = document.getElementById('carrusel');
const carruselContent = carruselElement.querySelector('.carousel-inner');
const productModal = document.getElementById('productModal');

// Función principal para obtener productos
async function obtenerProductos() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const products = await response.json();
        return products;
    } catch (error) {
        console.error('Error al cargar los productos:', error);
        return [];
    }
}

// Función para mostrar el catálogo completo
function mostrarCatalogo(productos) {
    catalogoElement.innerHTML = productos.map(product => `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body">
                    <h5 class="card-title">${product.title}</h5>
                    <p class="card-text">$${product.price}</p>
                    <button class="btn btn-primary" onclick="mostrarDetalles(${product.id})">
                        Ver detalles
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Función para mostrar las ofertas
function mostrarOfertas(productos) {
    // Seleccionar productos específicos (1º, 4º y 7º)
    const productosSeleccionados = productos.filter((_, index) => [0, 3, 6].includes(index));
    
    ofertasElement.innerHTML = productosSeleccionados.map(product => `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <div class="offer-badge">Oferta</div>
                <img src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body">
                    <h5 class="card-title">${product.title}</h5>
                    <p class="card-text">
                        <span class="text-decoration-line-through">$${(product.price * 1.2).toFixed(2)}</span>
                        <span class="text-danger fw-bold">$${product.price}</span>
                    </p>
                    <button class="btn btn-danger" onclick="mostrarDetalles(${product.id})">
                        Ver oferta
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Función para mostrar el carrusel
function mostrarCarrusel(productos) {
    // Seleccionar 3 productos aleatorios
    const randomProducts = [...productos]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
    
    carruselContent.innerHTML = randomProducts.map((product, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
            <img src="${product.image}" class="d-block w-100" alt="${product.title}">
            <div class="carousel-caption d-none d-md-block">
                <h5>${product.title}</h5>
                <button class="btn btn-light" onclick="mostrarDetalles(${product.id})">
                    Ver detalles
                </button>
            </div>
        </div>
    `).join('');
}

// Función para mostrar los detalles del producto en el modal
async function mostrarDetalles(productId) {
    try {
        const response = await fetch(`${PRODUCTS_ENDPOINT}/${productId}`);
        const product = await response.json();
        
        const modalTitle = productModal.querySelector('.modal-title');
        const modalBody = productModal.querySelector('.modal-body');
        
        modalTitle.textContent = product.title;
        modalBody.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <img src="${product.image}" class="img-fluid" alt="${product.title}">
                </div>
                <div class="col-md-6">
                    <p class="h3 mb-3">$${product.price}</p>
                    <p class="mb-3">${product.description}</p>
                    <p><strong>Categoría:</strong> ${product.category}</p>
                    <button class="btn btn-success">Agregar al carrito</button>
                </div>
            </div>
        `;
        
        // Mostrar el modal
        const modal = new bootstrap.Modal(productModal);
        modal.show();
    } catch (error) {
        console.error('Error al cargar los detalles del producto:', error);
    }
}

// Inicialización cuando el DOM está cargado
document.addEventListener('DOMContentLoaded', async () => {
    const productos = await obtenerProductos();
    mostrarCatalogo(productos);
    mostrarOfertas(productos);
    mostrarCarrusel(productos);
});