// ==========================================
// CARRITO DE COMPRAS - VERSIÓN DEFINITIVA
// ==========================================

// Variables globales
let cart = [];
let cartModal = null;

// ========== PRODUCTOS ==========
const allProducts = [
    // Camisetas
    { id: 1, name: "Camiseta Dragon Ball Z", price: 19.99, image: "imagenes/camisee.jpg", category: "camisetas" },
    { id: 2, name: "Camiseta Naruto Shippuden", price: 24.99, image: "imagenes/naruto.jpg", category: "camisetas" },
    { id: 3, name: "Camiseta One Piece - Luffy", price: 28.99, image: "imagenes/camiseta-one-piece-zoro.jpg", category: "camisetas" },
    { id: 4, name: "Camiseta Jujutsu Kaisen", price: 15.99, image: "imagenes/jutsu.jpg", category: "camisetas" },
    { id: 5, name: "Camiseta Demon Slayer", price: 22.99, image: "imagenes/demon.jpg", category: "camisetas" },
    // Peluches
    { id: 6, name: "Peluche Pikachu 25cm", price: 20.25, image: "imagenes/picachu.jfif", category: "peluches" },
    { id: 7, name: "Peluche Totoro Gigante", price: 19.99, image: "imagenes/totoro.jpg", category: "peluches" },
    { id: 8, name: "Peluche Tanjiro Kamado", price: 34.99, image: "imagenes/tanjiro.jpg", category: "peluches" },
    { id: 9, name: "Peluche Nezuko-chan", price: 16.45, image: "imagenes/nezuko.jfif", category: "peluches" },
    { id: 10, name: "Peluche Monkey D. Luffy", price: 25.99, image: "imagenes/monkey.jpg", category: "peluches" },
    // Productos Destacados
    { id: 11, name: "Peluche Anya", price: 23.80, image: "imagenes/images.jfif", category: "destacados" },
    { id: 12, name: "Camiseta One Piece", price: 24.99, image: "imagenes/camiseta.jfif", category: "destacados" },
    { id: 13, name: "Sudadera Chainsaw Man", price: 59.99, image: "imagenes/sudadera.jpg", category: "destacados" },
    { id: 14, name: "Funko Pop One Piece", price: 19.99, image: "imagenes/funkopop.jfif", category: "destacados" },
    // NUEVA COLECCIÓN
    { id: 15, name: "Camiseta Urbana", price: 19.99, image: "https://i.etsystatic.com/17757261/r/il/5bd4e5/5440099391/il_1080xN.5440099391_bzrs.jpg", category: "nueva" },
    { id: 16, name: "Gorro Negro", price: 12.99, image: "https://nosoiotaku.com/cdn/shop/files/gorroakatsuki.png?v=1716425757", category: "nueva" },
    { id: 17, name: "Pantalón", price: 39.99, image: "https://http2.mlstatic.com/D_NQ_NP_2X_683084-MLM83474978097_042025-F.webp", category: "nueva" },
    { id: 18, name: "Cazadora", price: 50.99, image: "https://www.jacketsexpert.com/wp-content/uploads/2020/11/hokage-jacket.jpg", category: "nueva" },
    { id: 19, name: "Gafas Pikachu", price: 19.99, image: "https://http2.mlstatic.com/D_NQ_NP_914235-MLB77241666511_062024-O.webp", category: "nueva" },
    { id: 20, name: "Paraguas", price: 49.99, image: "https://www.espadasyorodetoledo.com/wp-content/uploads/2025/06/S0317.png", category: "nueva" }
];

// ========== FUNCIONES DEL CARRITO ==========

function loadCart() {
    try {
        const savedCart = localStorage.getItem('animeUrbanoCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        } else {
            cart = [];
        }
    } catch(e) {
        cart = [];
    }
    updateCartCount();
}

function saveCart() {
    try {
        localStorage.setItem('animeUrbanoCart', JSON.stringify(cart));
    } catch(e) {}
    updateCartCount();
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    cartCountElements.forEach(element => {
        if (element) {
            element.textContent = totalItems;
        }
    });
}

function addToCart(productId, productName, productPrice, productImage) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }
    
    saveCart();
    showNotification(`✨ ${productName} añadido al carrito`);
    
    if (cartModal && cartModal.style.display === 'flex') {
        renderCartModal();
    }
}

function removeFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        showNotification(`🗑️ ${item.name} eliminado`, '#ff4444');
        if (cartModal && cartModal.style.display === 'flex') {
            renderCartModal();
        }
    }
}

function updateProductQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        if (cartModal && cartModal.style.display === 'flex') {
            renderCartModal();
        }
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
}

function showNotification(message, bgColor = '#7b00ff') {
    const oldNotifications = document.querySelectorAll('.cart-notification');
    oldNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${message}</span>`;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 12px 20px;
        border-radius: 10px;
        font-size: 14px;
        z-index: 10001;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        font-family: Arial, sans-serif;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification) notification.remove();
    }, 2500);
}

// ========== MODAL DEL CARRITO ==========

function renderCartModal() {
    if (!cartModal) return;
    
    const emptyCartDiv = cartModal.querySelector('.empty-cart');
    const cartItemsDiv = cartModal.querySelector('.cart-items');
    const cartFooter = cartModal.querySelector('.cart-footer');
    const totalSpan = cartModal.querySelector('.cart-total');
    const itemCountSpan = cartModal.querySelector('.cart-item-count');
    
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    if (!cart.length || cart.length === 0) {
        if (emptyCartDiv) emptyCartDiv.style.display = 'flex';
        if (cartItemsDiv) cartItemsDiv.style.display = 'none';
        if (cartFooter) cartFooter.style.display = 'none';
        if (itemCountSpan) itemCountSpan.textContent = '0';
    } else {
        if (emptyCartDiv) emptyCartDiv.style.display = 'none';
        if (cartItemsDiv) cartItemsDiv.style.display = 'block';
        if (cartFooter) cartFooter.style.display = 'flex';
        if (itemCountSpan) itemCountSpan.textContent = totalItems;
        
        if (cartItemsDiv) {
            cartItemsDiv.innerHTML = '';
            cart.forEach(item => {
                const price = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
                const quantity = item.quantity || 1;
                
                const itemElement = document.createElement('div');
                itemElement.className = 'cart-item';
                itemElement.innerHTML = `
                    <div class="cart-item-image">
                        <img src="${item.image || 'https://placehold.co/200x200/7b00ff/white?text=Producto'}" alt="${item.name}" onerror="this.src='https://placehold.co/200x200/7b00ff/white?text=Producto'">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name || 'Producto'}</h4>
                        <p>${price.toFixed(2)}€</p>
                    </div>
                    <div class="cart-item-actions">
                        <button class="cart-qty-btn minus" data-id="${item.id}">
                            <i class="fa-solid fa-minus"></i>
                        </button>
                        <span class="cart-qty">${quantity}</span>
                        <button class="cart-qty-btn plus" data-id="${item.id}">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                        <button class="cart-remove-btn" data-id="${item.id}">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                `;
                cartItemsDiv.appendChild(itemElement);
            });
        }
        
        if (totalSpan) {
            const total = getCartTotal();
            totalSpan.textContent = total.toFixed(2) + '€';
        }
        
        // Event listeners
        document.querySelectorAll('.cart-qty-btn.minus').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                const item = cart.find(i => i.id === id);
                if (item) {
                    const newQty = (item.quantity || 1) - 1;
                    updateProductQuantity(id, newQty);
                }
            };
        });
        
        document.querySelectorAll('.cart-qty-btn.plus').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                const item = cart.find(i => i.id === id);
                if (item) {
                    const newQty = (item.quantity || 1) + 1;
                    updateProductQuantity(id, newQty);
                }
            };
        });
        
        document.querySelectorAll('.cart-remove-btn').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                removeFromCart(id);
            };
        });
    }
}

function createCartModal() {
    const existingModal = document.querySelector('.cart-modal');
    if (existingModal) existingModal.remove();
    
    const modal = document.createElement('div');
    modal.className = 'cart-modal';
    modal.innerHTML = `
        <div class="cart-modal-content">
            <div class="cart-modal-header">
                <h2><i class="fa-solid fa-cart-shopping"></i> Mi Carrito</h2>
                <button class="cart-close-btn">&times;</button>
            </div>
            <div class="cart-modal-body">
                <div class="empty-cart">
                    <i class="fa-solid fa-bag-shopping"></i>
                    <p>No hay productos en el carrito</p>
                    <button class="continue-shopping-btn">Seguir comprando</button>
                </div>
                <div class="cart-items" style="display: none;"></div>
            </div>
            <div class="cart-footer" style="display: none;">
                <div class="cart-total-info">
                    <span>Total (<span class="cart-item-count">0</span> productos):</span>
                    <span class="cart-total">0.00€</span>
                </div>
                <div class="cart-buttons">
                    <button class="continue-shopping-btn">Seguir comprando</button>
                    <button class="checkout-btn">Finalizar compra</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelector('.cart-close-btn').onclick = () => {
        modal.style.display = 'none';
    };
    
    modal.querySelectorAll('.continue-shopping-btn').forEach(btn => {
        btn.onclick = () => {
            modal.style.display = 'none';
        };
    });
    
    modal.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };
    
    const checkoutBtn = modal.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.onclick = () => {
            if (cart.length > 0) {
                const total = getCartTotal();
                alert(`🛍️ Total a pagar: ${total.toFixed(2)}€\n✨ ¡Gracias por tu compra! ✨`);
                cart = [];
                saveCart();
                renderCartModal();
                modal.style.display = 'none';
            }
        };
    }
    
    return modal;
}

function openCart() {
    if (!cartModal) {
        cartModal = createCartModal();
    }
    renderCartModal();
    cartModal.style.display = 'flex';
}

// ========== GENERAR PRODUCTOS ==========

function generateProducts() {
    const merchSection = document.querySelector('.merch-section');
    if (!merchSection) return;
    
    // Eliminar secciones existentes
    const existingCamisetas = document.getElementById('camisetas-section');
    const existingPeluches = document.getElementById('peluches-section');
    if (existingCamisetas) existingCamisetas.remove();
    if (existingPeluches) existingPeluches.remove();
    
    // Crear sección de CAMISETAS
    const camisetasSection = document.createElement('div');
    camisetasSection.id = 'camisetas-section';
    camisetasSection.innerHTML = `
        <h1 class="section-title">👕 CAMISETAS ANIME</h1>
        <div class="products-container" id="camisetas-container"></div>
    `;
    
    // Crear sección de PELUCHES
    const peluchesSection = document.createElement('div');
    peluchesSection.id = 'peluches-section';
    peluchesSection.innerHTML = `
        <h1 class="section-title">🧸 PELUCHES ANIME</h1>
        <div class="products-container" id="peluches-container"></div>
    `;
    
    // Insertar
    merchSection.insertAdjacentElement('afterend', camisetasSection);
    camisetasSection.insertAdjacentElement('afterend', peluchesSection);
    
    // Llenar camisetas
    const camisetasContainer = document.getElementById('camisetas-container');
    const camisetas = allProducts.filter(p => p.category === 'camisetas');
    camisetas.forEach(product => {
        const productDiv = createProductCard(product);
        camisetasContainer.appendChild(productDiv);
    });
    
    // Llenar peluches
    const peluchesContainer = document.getElementById('peluches-container');
    const peluches = allProducts.filter(p => p.category === 'peluches');
    peluches.forEach(product => {
        const productDiv = createProductCard(product);
        peluchesContainer.appendChild(productDiv);
    });
}

function createProductCard(product) {
    const productDiv = document.createElement('div');
    productDiv.className = 'producto';
    productDiv.innerHTML = `
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/150x150/7b00ff/white?text=${encodeURIComponent(product.name)}'">
        <p class="descripcion">${product.name}</p>
        <p class="precio">${product.price.toFixed(2)}€</p>
        <button class="add-to-cart-btn" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">
            Añadir al carrito
        </button>
    `;
    
    const btn = productDiv.querySelector('.add-to-cart-btn');
    btn.onclick = function(e) {
        e.preventDefault();
        const id = parseInt(this.dataset.id);
        const name = this.dataset.name;
        const price = parseFloat(this.dataset.price);
        const image = this.dataset.image;
        addToCart(id, name, price, image);
    };
    
    return productDiv;
}

// ========== CONFIGURAR PRODUCTOS DESTACADOS ==========

function setupFeaturedProducts() {
    const featuredBtns = document.querySelectorAll('.featured-add-btn');
    
    featuredBtns.forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const card = this.closest('.featured-card');
            if (!card) return;
            
            // Obtener datos del producto
            const id = parseInt(card.dataset.id);
            const name = card.dataset.name;
            const price = parseFloat(card.dataset.price);
            
            // 🔥 IMPORTANTE: Tomar la imagen del <img> dentro del producto
            const imgElement = card.querySelector('.featured-image img');
            let image = imgElement ? imgElement.src : card.dataset.image;
            
            // Si la imagen es de placehold, usar la imagen de allProducts
            if (image.includes('placehold.co')) {
                const product = allProducts.find(p => p.id === id);
                if (product) {
                    image = product.image;
                }
            }
            
            console.log('Añadiendo producto destacado:', { id, name, price, image });
            
            // Buscar si el producto ya existe en allProducts
            let existingProduct = allProducts.find(p => p.name === name);
            let finalId, finalImage, finalPrice;
            
            if (existingProduct) {
                finalId = existingProduct.id;
                finalImage = existingProduct.image;
                finalPrice = existingProduct.price;
            } else {
                finalId = id;
                finalImage = image;
                finalPrice = price;
            }
            
            addToCart(finalId, name, finalPrice, finalImage);
        };
    });
}

// ========== CONFIGURAR ICONO CARRITO ==========

function setupCartIcon() {
    const cartIcon = document.querySelector('.icons .cart');
    if (cartIcon) {
        cartIcon.onclick = (e) => {
            e.preventDefault();
            openCart();
        };
    }
}

// ========== CONFIGURAR BÚSQUEDA ==========

function setupSearch() {
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box button');
    
    if (!searchInput) return;
    
    const searchProducts = () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const allProductos = document.querySelectorAll('.producto');
        
        allProductos.forEach(producto => {
            const name = producto.querySelector('.descripcion')?.textContent.toLowerCase() || '';
            if (searchTerm === '' || name.includes(searchTerm)) {
                producto.style.display = 'flex';
            } else {
                producto.style.display = 'none';
            }
        });
    };
    
    if (searchBtn) {
        searchBtn.onclick = searchProducts;
    }
    searchInput.onkeyup = (e) => {
        if (e.key === 'Enter') searchProducts();
    };
}

// ========== CONFIGURAR NUEVA COLECCIÓN (versión mejorada) ==========

function setupNuevaColeccion() {
    // Usar event delegation para capturar clics en todos los botones de nueva colección
    document.querySelector('.nueva-coleccion')?.addEventListener('click', function(e) {
        const btn = e.target.closest('.add-to-cart-btn');
        if (!btn) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        // Obtener datos del producto
        const id = parseInt(btn.dataset.id);
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        const image = btn.dataset.image;
        
        // Verificar que los datos existan
        if (!id || !name || isNaN(price) || !image) {
            console.error('Datos del producto incompletos:', { id, name, price, image });
            return;
        }
        
        console.log('Añadiendo producto de nueva colección:', { id, name, price, image });
        
        // Llamar a la función addToCart
        addToCart(id, name, price, image);
    });
}

// ========== CONFIGURAR NAVEGACIÓN ==========

function setupNavigation() {
    const merchBtn = document.querySelector('.merch-btn');
    if (merchBtn) {
        merchBtn.onclick = () => {
            const camisetasSection = document.getElementById('camisetas-section');
            if (camisetasSection) camisetasSection.scrollIntoView({ behavior: 'smooth' });
        };
    }
    
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.onclick = (e) => {
            const text = link.textContent.trim().toLowerCase();
            if (text === 'peluches') {
                e.preventDefault();
                const peluchesSection = document.getElementById('peluches-section');
                if (peluchesSection) peluchesSection.scrollIntoView({ behavior: 'smooth' });
            } else if (text === 'camisetas' || text === 'novedades') {
                e.preventDefault();
                const camisetasSection = document.getElementById('camisetas-section');
                if (camisetasSection) camisetasSection.scrollIntoView({ behavior: 'smooth' });
            }
        };
    });
}

// ========== LIMPIAR DATOS ANTIGUOS ==========

function clearOldCart() {
    try {
        const saved = localStorage.getItem('animeUrbanoCart');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (!Array.isArray(parsed)) {
                localStorage.removeItem('animeUrbanoCart');
            }
        }
    } catch(e) {
        localStorage.removeItem('animeUrbanoCart');
    }
}

// ========== INICIALIZACIÓN ==========

document.addEventListener('DOMContentLoaded', () => {
    // Limpiar datos corruptos si existen
    clearOldCart();
    
    // Cargar carrito
    loadCart();
    
    // Generar productos (camisetas y peluches)
    generateProducts();
    
    // Configurar productos destacados
    setupFeaturedProducts();
    
    // Configurar icono del carrito
    setupCartIcon();
    
    // Configurar búsqueda
    setupSearch();
    
    // Configurar navegación
    setupNavigation();

    setupNuevaColeccion(); 

});