// URLs de la API
const API_URL = 'https://fakestoreapi.com';
const PRODUCTS_ENDPOINT = `${API_URL}/products`;

// Referencias a elementos del DOM
const productsContainer = document.getElementById('productsContainer');
const offersContainer = document.getElementById('offersContainer');
const carouselContent = document.getElementById('carouselContent');
const productModal = document.getElementById('productModal');

// Función para cargar todos los productos
async function loadProducts() {
    try {
        const response = await fetch(PRODUCTS_ENDPOINT);
        const products = await response.json();
        
        // Mostrar todos los productos en el catálogo
        displayProducts(products);
        
        // Mostrar ofertas específicas (productos 1, 4 y 7)
        displayOffers(products);
        
        // Mostrar carrusel con 3 productos aleatorios
        displayCarousel(products);
    } catch (error) {
        console.error('Error al cargar los productos:', error);
    }
}

// Función para mostrar los productos en el catálogo
function displayProducts(products) {
    productsContainer.innerHTML = products.map(product => `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body">
                    <h5 class="card-title">${product.title}</h5>
                    <p class="card-text">$${product.price}</p>
                    <button class="btn btn-primary" onclick="showProductDetails(${product.id})">
                        Ver detalles
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Función para mostrar las ofertas
function displayOffers(products) {
    const offerIndices = [0, 3, 6]; // Índices para los productos 1, 4 y 7
    const offers = offerIndices.map(index => products[index]);
    
    offersContainer.innerHTML = offers.map(product => `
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
                    <button class="btn btn-danger" onclick="showProductDetails(${product.id})">
                        Ver oferta
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Función para mostrar el carrusel
function displayCarousel(products) {
    // Seleccionar 3 productos aleatorios
    const randomProducts = [...products]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
    
    carouselContent.innerHTML = randomProducts.map((product, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
            <img src="${product.image}" class="d-block w-100" alt="${product.title}">
            <div class="carousel-caption d-none d-md-block">
                <h5>${product.title}</h5>
                <button class="btn btn-light" onclick="showProductDetails(${product.id})">
                    Ver detalles
                </button>
            </div>
        </div>
    `).join('');
}

// Función para mostrar los detalles del producto en el modal
async function showProductDetails(productId) {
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

// Cargar los productos al iniciar la página
loadProducts();