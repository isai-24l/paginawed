// ===== BASE DE DATOS EXPANDIDA =====
const games = [
    { id: 1, title: "The Legend of Zelda: BOTW", category: "Aventura", price: 59.99, rating: 9.5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5Xd9NrlvW6mrtSmcRkpaXpG_opsqSf2imQai7QI9ZVQ&s=10https://images.unsplash.com/photo-1535869b6834-563aea50ccdb?w=500&h=650&fit=crop", discount: 10 },
    { id: 2, title: "Minecraft", category: "Sandbox", price: 29.99, rating: 9.0, img: "https://store-images.s-microsoft.com/image/apps.17382.13510798885735219.9735d495-578c-4a4c-b892-3eb3a780b3a0.d3792486-cf98-40c0-a2c1-d6443f0e2b70", discount: 10 },
    { id: 3, title: "Red Dead Redemption 2", category: "Mundo Abierto", price: 49.99, rating: 9.7, img: "https://upload.wikimedia.org/wikipedia/en/thumb/4/44/Red_Dead_Redemption_II.jpg/250px-Red_Dead_Redemption_II.jpg", discount: 15 },
    { id: 4, title: "Hollow Knight", category: "Metroidvania", price: 14.99, rating: 9.3, img: "https://upload.wikimedia.org/wikipedia/en/thumb/d/de/Hollow_Knight_2026_cover_art.jpg/250px-Hollow_Knight_2026_cover_art.jpg", discount: 0 },
    { id: 5, title: "Cyberpunk 2077", category: "RPG", price: 59.99, rating: 8.5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_7CQLID0YhGPd61rWxInhSSKcaBuPij3-Gn2Nahke4_tksdzH8A-QhiA&s=10", discount: 20 },
    { id: 6, title: "Elden Ring", category: "RPG", price: 59.99, rating: 9.4, img: "https://juegosdigitalesnicaragua.com/files/images/productos/1738015014-elden-ring-nightreign-ps4-pre-orden-0.webp", discount: 0 },
    { id: 7, title: "The Witcher 3", category: "RPG", price: 39.99, rating: 9.6, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC9GOtUV78iTqqn1OuGK3KNc1z8hUxkFNr9BC6nwnjM57EuLj9adXYou0R&s=10", discount: 25 },
    { id: 8, title: "Dark Souls III", category: "Souls-like", price: 49.99, rating: 9.2, img: "https://juegosdigitalesnicaragua.com/files/images/productos/1719534124-dark-souls-iii-xbox-series-xs-0.webp", discount: 10 },
    { id: 9, title: "Stardew Valley", category: "Simulación", price: 14.99, rating: 9.1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8xxncjnHvNyXht-zZraFjHZPmPeKXQoD1WflFQGZ_pQ&s=10", discount: 0 },
    { id: 10, title: "Hades", category: "Acción", price: 24.99, rating: 9.3, img: "https://image.api.playstation.com/vulcan/ap/rnd/202104/0517/9AcM3vy5t77zPiJyKHwRfnNT.png", discount: 20 },
    { id: 11, title: "Blasphemous", category: "Metroidvania", price: 24.99, rating: 8.8, img: "https://store-images.s-microsoft.com/image/apps.48288.14467989922179877.4281a03c-f00f-4e46-b74d-f95353494fc6.30cea89c-6409-4ec1-afef-54946eed74c7", discount: 0 },
    { id: 12, title: "Skyrim", category: "RPG", price: 59.99, rating: 9.4, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTToP8tUgWXUkkpWX0Rsw5ABbbnmJ5KL2Fqdw0QUMR-FQ&s=10", discount: 30 },
    { id: 13, title: "Portal 2", category: "Puzzle", price: 19.99, rating: 9.5, img: "https://m.media-amazon.com/images/I/811ZPN+7KML._AC_UF1000,1000_QL80_.jpg ", discount: 0 },
    { id: 14, title: "Terraria", category: "Sandbox", price: 29.99, rating: 9.0, img: "https://m.media-amazon.com/images/I/919Ga6kwAcL.jpg", discount: 15 },
    { id: 15, title: "Fallout 4", category: "RPG", price: 39.99, rating: 8.9, img: "https://juegosdigitaleschile.com/files/images/productos/1651883238-fallout-4-game-of-the-year-edition-xbox-one-0.jpg", discount: 20 },
    { id: 16, title: "Monster Hunter World", category: "Acción", price: 59.99, rating: 9.2, img: "https://assetsio.gnwcdn.com/monster-hunter-4-ultimate-is-the-series-at-its-approachable-best-1421329748317.jpg?width=1600&height=900&fit=crop&quality=100&format=png&enable=upscale&auto=webp", discount: 0 },
    { id: 17, title: "Genshin Impact", category: "RPG", price: 0.00, rating: 8.7, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvHnKey6-S7O7lTimybz5oyCFFnXergZQlG1GSPT8moReflBH3dBf_NdU&s=10", discount: 0 },
    { id: 18, title: "Valorant", category: "Shooter", price: 0.00, rating: 8.6, img: "https://store-images.s-microsoft.com/image/apps.21507.13663857844271189.4c1de202-3961-4c40-a0aa-7f4f1388775a.20ed7782-0eda-4f9d-b421-4cc47492edc6", discount: 0 },
    { id: 19, title: "Among Us", category: "Social", price: 4.99, rating: 8.4, img: "https://juegosdigitalesnicaragua.com/files/images/productos/1702418211-among-us-vr-ps5-0.jpg", discount: 50 },
    { id: 20, title: "The Sims 4", category: "Simulación", price: 39.99, rating: 8.3, img: "https://m.media-amazon.com/images/I/61iWi1e5G2L.jpg", discount: 0 }
];

const coupons = { NEXUS20: 0.20, GAMER15: 0.15, SUMMER25: 0.25 };

// ===== SISTEMA DE NOTIFICACIONES TOAST =====
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    toast.innerHTML = `<span style="margin-right: 10px;">${icon}</span>${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ===== AUTENTICACIÓN MEJORADA =====
function login(event) {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const email = document.getElementById('email')?.value.trim() || '';
    
    if (!username || !password) {
        showToast("Por favor completa todos los campos.", "error");
        return;
    }
    if (username.length < 3) {
        showToast("El usuario debe tener al menos 3 caracteres.", "error");
        return;
    }
    if (password.length < 4) {
        showToast("La contraseña debe tener al menos 4 caracteres.", "error");
        return;
    }
    
    const userData = {
        username,
        email,
        loginTime: new Date().toISOString(),
        purchaseHistory: [],
        favorites: [],
        totalSpent: 0
    };
    
    const allUsers = JSON.parse(localStorage.getItem('allUsers')) || {};
    if (!allUsers[username]) {
        allUsers[username] = userData;
    }
    localStorage.setItem('allUsers', JSON.stringify(allUsers));
    localStorage.setItem('loggedUser', JSON.stringify(userData));
    
    showToast(`¡Bienvenido, ${username}!`, "success");
    setTimeout(() => window.location.href = 'index.html', 1500);
}

function logout() {
    localStorage.removeItem('loggedUser');
    showToast("Sesión cerrada.", "success");
    setTimeout(() => window.location.href = 'index.html', 1000);
}

function toggleFavorite(gameId) {
    const user = JSON.parse(localStorage.getItem('loggedUser'));
    if (!user) {
        showToast("Debes iniciar sesión.", "error");
        return;
    }
    
    const game = games.find(g => g.id === gameId);
    if (!user.favorites) user.favorites = [];
    
    const idx = user.favorites.indexOf(gameId);
    if (idx > -1) {
        user.favorites.splice(idx, 1);
        showToast(`${game.title} removido de favoritos.`, "success");
    } else {
        user.favorites.push(gameId);
        showToast(`¡${game.title} añadido a favoritos!`, "success");
    }
    localStorage.setItem('loggedUser', JSON.stringify(user));
    loadCatalog();
}

function isFavorite(gameId) {
    const user = JSON.parse(localStorage.getItem('loggedUser'));
    return user && user.favorites && user.favorites.includes(gameId);
}

function checkAuth() {
    const loggedUser = localStorage.getItem('loggedUser');
    const authLink = document.getElementById('authLink');
    if (!authLink) return;
    
    if (loggedUser) {
        const user = JSON.parse(loggedUser);
        authLink.textContent = `Cerrar sesión (${user.username})`;
        authLink.onclick = (e) => { e.preventDefault(); logout(); };
        authLink.href = '#';
    } else {
        authLink.textContent = 'Iniciar Sesión';
        authLink.href = 'login.html';
        authLink.onclick = null;
    }
    updateCartCounter();
}

function updateCartCounter() {
    const counter = document.getElementById('cartCounter');
    if (!counter) return;
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    counter.textContent = total;
    counter.style.display = total > 0 ? 'inline-block' : 'none';
}

// ===== CATÁLOGO AVANZADO =====
function loadCatalog(filterQuery = "", category = "Todos") {
    const grid = document.getElementById('gameGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    let filteredGames = games.filter(game => {
        const matchQuery = game.title.toLowerCase().includes(filterQuery.toLowerCase()) || 
                          game.category.toLowerCase().includes(filterQuery.toLowerCase());
        const matchCategory = category === "Todos" || game.category === category;
        return matchQuery && matchCategory;
    });
    
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        const sortValue = sortSelect.value;
        if (sortValue === 'rating') filteredGames.sort((a, b) => b.rating - a.rating);
        if (sortValue === 'price-asc') filteredGames.sort((a, b) => a.price - b.price);
        if (sortValue === 'price-desc') filteredGames.sort((a, b) => b.price - a.price);
        if (sortValue === 'discount') filteredGames.sort((a, b) => b.discount - a.discount);
    }

    if (filteredGames.length === 0) {
        grid.innerHTML = `<h3 style="grid-column: 1/-1; text-align:center; color: #666;">❌ No se encontraron juegos.</h3>`;
        return;
    }

    filteredGames.forEach(game => {
        const isFav = isFavorite(game.id);
        const discountedPrice = game.discount > 0 ? (game.price * (1 - game.discount / 100)).toFixed(2) : game.price;
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <span class="badge">${game.category}</span>
                ${game.discount > 0 ? `<span class="discount-badge">-${game.discount}%</span>` : ''}
                <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${game.id})" title="Favoritos">♥</button>
            </div>
            <img src="${game.img}" alt="${game.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/250x320?text=No+Image'">
            <div class="card-info">
                <h3>${game.title}</h3>
                <div class="rating">⭐ ${game.rating}/10</div>
                <div class="price-group">
                    ${game.discount > 0 ? `<span class="original-price">$${game.price.toFixed(2)}</span>` : ''}
                    <div class="price">$${discountedPrice}</div>
                </div>
                <button class="btn-primary" onclick="addToCart(${game.id})">🛒 Añadir</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

const searchInput = document.getElementById('searchInput');
if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const category = document.getElementById('categorySelect')?.value || "Todos";
        loadCatalog(e.target.value, category);
    });
}

const categorySelect = document.getElementById('categorySelect');
if(categorySelect) {
    categorySelect.addEventListener('change', (e) => {
        const query = document.getElementById('searchInput')?.value || '';
        loadCatalog(query, e.target.value);
    });
}

const sortSelect = document.getElementById('sortSelect');
if(sortSelect) {
    sortSelect.addEventListener('change', () => {
        const query = document.getElementById('searchInput')?.value || '';
        const category = document.getElementById('categorySelect')?.value || "Todos";
        loadCatalog(query, category);
    });
}

// ===== CARRITO MEJORADO =====
function addToCart(gameId) {
    if(!localStorage.getItem('loggedUser')) {
        showToast("Debes iniciar sesión para comprar.", "error");
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }
    
    const game = games.find(g => g.id === gameId);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => item.id === gameId);
    if(existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
        showToast(`Cantidad de ${game.title} aumentada.`, "success");
    } else {
        cart.push({ ...game, quantity: 1 });
        showToast(`¡${game.title} añadido al carrito!`, "success");
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
}

function removeFromCart(gameId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== gameId);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCheckout();
    updateCartCounter();
    showToast("Artículo eliminado del carrito.", "success");
}

function updateQuantity(gameId, delta) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === gameId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(gameId);
            return;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCheckout();
        updateCartCounter();
    }
}

function applyCoupon() {
    const couponInput = document.getElementById('couponInput');
    if (!couponInput) return;
    
    const code = couponInput.value.toUpperCase();
    if (!coupons[code]) {
        showToast("Cupón inválido.", "error");
        return;
    }
    
    localStorage.setItem('appliedCoupon', code);
    showToast(`¡Cupón ${code} aplicado! Descuento: ${Math.round(coupons[code] * 100)}%`, "success");
    loadCheckout();
}

function loadCheckout() {
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    
    if (!cartItems || !totalPrice) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; color:#888; padding:30px;">Tu carrito está vacío. <a href="index.html" style="color: var(--accent);">Volver al catálogo</a></p>';
        if (totalPrice) totalPrice.textContent = '0.00';
        return;
    }
    
    let subtotal = 0;
    const table = document.createElement('table');
    table.className = 'cart-table';
    table.innerHTML = `
        <thead>
            <tr>
                <th>Juego</th>
                <th>Cantidad</th>
                <th>Precio Unit.</th>
                <th>Total</th>
                <th>Acción</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    const tbody = table.querySelector('tbody');
    
    cart.forEach(item => {
        const price = item.discount ? item.price * (1 - item.discount / 100) : item.price;
        const itemTotal = price * (item.quantity || 1);
        subtotal += itemTotal;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${item.title}</strong></td>
            <td class="qty-cell">
                <button onclick="updateQuantity(${item.id}, -1)" class="qty-btn">−</button>
                <span>${item.quantity || 1}</span>
                <button onclick="updateQuantity(${item.id}, 1)" class="qty-btn">+</button>
            </td>
            <td>$${price.toFixed(2)}</td>
            <td>$${itemTotal.toFixed(2)}</td>
            <td><button onclick="removeFromCart(${item.id})" class="btn-delete">🗑</button></td>
        `;
        tbody.appendChild(row);
    });
    
    cartItems.appendChild(table);
    
    const appliedCoupon = localStorage.getItem('appliedCoupon');
    let discountAmount = 0;
    if (appliedCoupon && coupons[appliedCoupon]) {
        discountAmount = subtotal * coupons[appliedCoupon];
    }
    
    const total = (subtotal - discountAmount).toFixed(2);
    
    if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2);
    if (discountEl) discountEl.textContent = discountAmount.toFixed(2);
    if (totalPrice) totalPrice.textContent = total;
}

// ===== VALIDACIÓN DE TARJETA =====
function formatCardNumber(input) {
    const value = input.value.replace(/\D/g, '').slice(0, 16);
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1-');
    input.value = formatted;
}

function formatExpiry(input) {
    let value = input.value.replace(/\D/g, '').slice(0, 4);
    if (value.length >= 2) value = value.slice(0, 2) + '/' + value.slice(2);
    input.value = value;
}

function validateCard(cardNum, expiry, cvv, holderName = '') {
    const cardRegex = /^\d{4}-\d{4}-\d{4}-\d{4}$/;
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    const cvvRegex = /^\d{3}$/;
    
    if (!cardRegex.test(cardNum)) {
        showToast("Formato de tarjeta inválido (XXXX-XXXX-XXXX-XXXX).", "error");
        return false;
    }
    if (!expiryRegex.test(expiry)) {
        showToast("Fecha de vencimiento inválida (MM/AA).", "error");
        return false;
    }
    if (!cvvRegex.test(cvv)) {
        showToast("CVV debe tener 3 dígitos.", "error");
        return false;
    }
    if (holderName && holderName.length < 3) {
        showToast("Nombre del titular inválido.", "error");
        return false;
    }
    return true;
}

function processPayment(event) {
    event.preventDefault();
    
    if (!localStorage.getItem('loggedUser')) {
        showToast("Debes iniciar sesión para pagar.", "error");
        return;
    }
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        showToast("Tu carrito está vacío.", "error");
        return;
    }
    
    const form = event.target;
    const cardNum = form.querySelector('input[placeholder*="XXXX"]').value;
    const expiry = form.querySelector('input[placeholder*="12/26"]').value;
    const cvv = form.querySelector('input[placeholder*="CVV"]')?.value || '';
    const holderName = form.querySelector('input[placeholder*="Titular"]')?.value || '';
    
    if (!validateCard(cardNum, expiry, cvv, holderName)) return;
    
    const user = JSON.parse(localStorage.getItem('loggedUser'));
    let subtotal = cart.reduce((sum, item) => {
        const price = item.discount ? item.price * (1 - item.discount / 100) : item.price;
        return sum + (price * (item.quantity || 1));
    }, 0);
    
    const appliedCoupon = localStorage.getItem('appliedCoupon');
    let discountAmount = 0;
    if (appliedCoupon && coupons[appliedCoupon]) {
        discountAmount = subtotal * coupons[appliedCoupon];
    }
    
    const total = (subtotal - discountAmount).toFixed(2);
    const txId = 'TX' + Date.now();
    
    const receipt = {
        username: user.username,
        txId,
        items: cart,
        subtotal: subtotal.toFixed(2),
        discount: discountAmount.toFixed(2),
        coupon: appliedCoupon || 'N/A',
        total,
        date: new Date().toISOString(),
        cardLast4: cardNum.slice(-4)
    };
    
    user.purchaseHistory = user.purchaseHistory || [];
    user.purchaseHistory.push(receipt);
    user.totalSpent = (parseFloat(user.totalSpent || 0) + parseFloat(total)).toFixed(2);
    localStorage.setItem('loggedUser', JSON.stringify(user));
    
    localStorage.setItem('lastReceipt', JSON.stringify(receipt));
    localStorage.removeItem('cart');
    localStorage.removeItem('appliedCoupon');
    
    showToast("¡Pago procesado exitosamente!", "success");
    setTimeout(() => window.location.href = 'receipt.html', 1500);
}

function loadReceipt() {
    const receipt = JSON.parse(localStorage.getItem('lastReceipt'));
    if (!receipt) {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('r-user').textContent = receipt.username;
    document.getElementById('r-tx').textContent = receipt.txId;
    document.getElementById('r-subtotal').textContent = receipt.subtotal || receipt.total;
    document.getElementById('r-discount').textContent = receipt.discount || '0.00';
    document.getElementById('r-coupon').textContent = receipt.coupon || 'N/A';
    document.getElementById('r-total').textContent = receipt.total;
    document.getElementById('r-card').textContent = '****' + receipt.cardLast4;
    document.getElementById('r-date').textContent = new Date(receipt.date).toLocaleString();
    
    const itemsList = document.getElementById('r-items');
    if (itemsList && receipt.items) {
        itemsList.innerHTML = receipt.items.map(item => `
            <div class="receipt-item">
                <span>${item.title} x${item.quantity || 1}</span>
                <span>$${(item.price * (item.quantity || 1)).toFixed(2)}</span>
            </div>
        `).join('');
    }
}

function viewPurchaseHistory() {
    const user = JSON.parse(localStorage.getItem('loggedUser'));
    if (!user || !user.purchaseHistory || user.purchaseHistory.length === 0) {
        showToast("No hay compras previas.", "info");
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h2>📜 Historial de Compras</h2>
            <p style="color: #888;">Total gastado: <strong>$${user.totalSpent}</strong></p>
            <div class="history-list">
                ${user.purchaseHistory.map(p => `
                    <div class="history-item">
                        <p><strong>ID:</strong> ${p.txId}</p>
                        <p><strong>Total:</strong> $${p.total}</p>
                        <p><strong>Fecha:</strong> ${new Date(p.date).toLocaleString()}</p>
                        <p><strong>Artículos:</strong> ${p.items.length}</p>
                    </div>
                `).join('')}
            </div>
            <button onclick="this.parentElement.parentElement.remove()" class="btn-close">Cerrar</button>
        </div>
    `;
    document.body.appendChild(modal);
    modal.onclick = (e) => e.target === modal && modal.remove();
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    if (document.getElementById('gameGrid')) loadCatalog();
    if (document.getElementById('cartItems')) loadCheckout();
    if (document.getElementById('r-user')) loadReceipt();
    if (document.getElementById('username')) {
        const form = document.querySelector('form');
        if (form) form.onsubmit = login;
    }
});
