


const products = [
    {
        id: 1,
        name: "Camisa en Oxford",
        placeholder: "Camisa Oxford",
        price: 32000,
        description: "Camisa tipo polo con cuello en terminaciones tipo Oxford para trabajo, con tres botones.",
        colors: ["#2167b0", "#102134", "#666", "#fff"],
        category: "Camisas"
    },
    {
        id: 2,
        name: "Camisa en Cuello Deportivo",
        placeholder: "Camisa Deportiva",
        price: 32000,
        description: "Camisa deportiva con cuello redondo, ideal para uso casual y cómodo.",
        colors: ["#7b1fa2", "#102134", "#388e3c", "#fff"],
        category: "Camisas"
    },
    {
        id: 3,
        name: "Camisa Manga Larga",
        placeholder: "Camisa M/L",
        price: 38000,
        description: "Camisa de manga larga con acabados premium, perfecta para entornos formales.",
        colors: ["#388e3c", "#102134", "#666", "#fff"],
        category: "Camisas"
    },
    {
        id: 4,
        name: "Camibuso en Franela",
        placeholder: "Camibuso",
        price: 38000,
        description: "Camibuso confeccionado en franela de alta calidad, cómodo y resistente.",
        colors: ["#f57c00", "#102134", "#666", "#fff"],
        category: "Camisas"
    },
    {
        id: 5,
        name: "Pantalón Drill Camuflado",
        placeholder: "Drill Camo",
        price: 42000,
        description: "Pantalón en drill con estampado camuflado, resistente y duradero.",
        colors: ["#c2185b", "#102134", "#666", "#fff"],
        category: "Pantalones"
    },
    {
        id: 6,
        name: "Pantalón en Drill Camuflado I",
        placeholder: "Drill Camo I",
        price: 45000,
        description: "Pantalón en drill camuflado de primera calidad, con diseño moderno.",
        colors: ["#00695c", "#102134", "#666", "#fff"],
        category: "Pantalones"
    },
    {
        id: 7,
        name: "Pantalón en Drill Sencillo",
        placeholder: "Drill Simple",
        price: 38000,
        description: "Pantalón en drill de color sÃ³lido, versátil para diferentes ocasiones.",
        colors: ["#558b2f", "#102134", "#666", "#fff"],
        category: "Pantalones"
    },
    {
        id: 8,
        name: "Pantalón en Jean",
        placeholder: "Jean",
        price: 38000,
        description: "Pantalón de jean clásico, resistente y con gran estilo casual.",
        colors: ["#3f51b5", "#102134", "#666", "#fff"],
        category: "Pantalones"
    },
    {
        id: 9,
        name: "Uniforme Antifluido",
        placeholder: "Antifluido",
        price: 120000,
        description: "Uniforme antifluido de alta resistencia, ideal para entornos laborales exigentes.",
        colors: ["#ff8f00", "#102134", "#666", "#fff"],
        category: "Uniformes"
    },
    {
        id: 10,
        name: "Uniforme Antifluido Dama",
        placeholder: "Antifluido Dama",
        price: 145000,
        description: "Uniforme antifluido diseÃ±ado específicamente para dama, con corte ergonÃ³mico.",
        colors: ["#ad1457", "#102134", "#666", "#fff"],
        category: "Uniformes"
    },
    {
        id: 11,
        name: "Uniforme Jean Dama",
        placeholder: "Jean Dama",
        price: 145000,
        description: "Uniforme de jean para dama, combinando estilo y comodidad.",
        colors: ["#1976d2", "#102134", "#666", "#fff"],
        category: "Uniformes"
    },
    {
        id: 12,
        name: "Bata Antifluido Dama",
        placeholder: "Bata",
        price: 45000,
        description: "Bata antifluido para dama, protección cómoda y elegante.",
        colors: ["#7b1fa2", "#102134", "#666", "#fff"],
        category: "Uniformes"
    },
    {
        id: 13,
        name: "Chaqueta Rompevientos",
        placeholder: "Rompevientos",
        price: 30000,
        description: "Chaqueta rompevientos ligera, ideal para protegerse del viento y la llovizna.",
        colors: ["#388e3c", "#102134", "#666", "#fff"],
        category: "Chaquetas"
    },
    {
        id: 14,
        name: "Chaqueta Rompevientos Corporativa",
        placeholder: "Corp. Rompe",
        price: 30000,
        description: "Chaqueta rompevientos con diseño corporativo, perfecta para equipos de trabajo.",
        colors: ["#f57c00", "#102134", "#666", "#fff"],
        category: "Chaquetas"
    },
    {
        id: 15,
        name: "Chaqueta Corporativa Forrada",
        placeholder: "Corp. Forrada",
        price: 30000,
        description: "Chaqueta corporativa forrada, abrigada y con identidad de marca.",
        colors: ["#c2185b", "#102134", "#666", "#fff"],
        category: "Chaquetas"
    },
    {
        id: 16,
        name: "Chaleco Drill",
        placeholder: "Chaleco",
        price: 30000,
        description: "Chaleco confeccionado en drill, práctico y con múltiples bolsillos.",
        colors: ["#00695c", "#102134", "#666", "#fff"],
        category: "Chaquetas"
    }
];




function loginRedirect() { window.location.href = "pages/home.html"; }
function goHome() { window.location.href = "../index.html"; }

function goToCart() { window.location.href = "carrito.html"; }

function goToPayments() { window.location.href = "pagos.html"; }
function goBack() { window.history.back(); }




function goBackToProducts() {
    
    if (history.length > 1) {
        history.back();
    } else {
        
        goToProducts();
    }
}




function toggleMenu() {
    const menu = document.getElementById('sideMenu');
    const overlay = document.getElementById('menuOverlay');
    if (menu && overlay) {
        menu.classList.toggle('open');
        overlay.classList.toggle('active');
    }
}
function closeMenu() {
    const menu = document.getElementById('sideMenu');
    const overlay = document.getElementById('menuOverlay');
    if (menu && overlay) {
        menu.classList.remove('open');
        overlay.classList.remove('active');
    }
}




function navigateTo(section) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    event.target.closest('.nav-item').classList.add('active');

    switch(section) {
        case 'home': window.location.href = "home.html"; break;
        case 'products': window.location.href = "productos.html"; break;
        case 'cart': window.location.href = "carrito.html"; break;
        case 'profile': window.location.href = "perfil.html"; break;
    }
}




function showProductDetails(productName, price, productId) {
    window.location.href = `previsualizador.html?id=${productId}`;
}
function getProductIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id')) || 1;
}
function loadProductData() {
    if (!window.location.pathname.includes('previsualizador')) return;
    
    const productId = getProductIdFromURL();
    const product = products.find(p => p.id === productId) || products[0];

    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-image').textContent = product.placeholder;
    document.getElementById('product-image').style.background = product.colors[0];
    document.getElementById('product-description').textContent = product.description;

    const colorGrid = document.getElementById('color-grid');
    if (colorGrid) {
        colorGrid.innerHTML = '';
        product.colors.forEach((color, index) => {
            const colorOption = document.createElement('div');
            colorOption.className = `color-option ${index === 0 ? 'selected' : ''}`;
            colorOption.style.background = color;
            colorOption.onclick = function() { selectColor(this); };
            if (color === "#fff") colorOption.style.border = "1px solid #eee";
            colorGrid.appendChild(colorOption);
        });
    }

    
    window.basePrice = product.price;
    updatePrice(1);
}




function selectSize(element) {
    document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    
    
    hideSizeError();
}
function selectColor(element) {
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    const productImage = document.getElementById('product-image');
    if (productImage) {
        productImage.style.background = element.style.background;
        productImage.style.color = element.style.background === "rgb(255, 255, 255)" ? "#102134" : "#fff";
    }
}




function increaseQuantity() {
    const quantityElement = document.getElementById('quantity');
    let quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
    updatePrice(quantity + 1);
}
function decreaseQuantity() {
    const quantityElement = document.getElementById('quantity');
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 1) {
        quantityElement.textContent = quantity - 1;
        updatePrice(quantity - 1);
    }
}
function updatePrice(quantity) {
    
    const totalPrice = window.basePrice * quantity;
    const formattedPrice = new Intl.NumberFormat('es-CO', {
        style: 'currency', currency: 'COP', minimumFractionDigits: 0
    }).format(totalPrice);
    const priceElement = document.getElementById('dynamic-price');
    if (priceElement) priceElement.textContent = formattedPrice;
}




function showNotification(message, isError = false) {
    
    const existingNotification = document.getElementById('custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    
    const notification = document.createElement('div');
    notification.id = 'custom-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${isError ? '#ff4444' : '#2167b0'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-family: 'Exo', sans-serif;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        max-width: 80%;
        text-align: center;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 3000);
    
    
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translate(-50%, -100px); opacity: 0; }
                to { transform: translate(-50%, 0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translate(-50%, 0); opacity: 1; }
                to { transform: translate(-50%, -100px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

function showSizeError() {
    
    const existingError = document.getElementById('size-error-message');
    if (existingError) {
        existingError.remove();
    }
    
    
    const errorElement = document.createElement('div');
    errorElement.id = 'size-error-message';
    errorElement.style.cssText = `
        color: #ff4444;
        font-size: 14px;
        margin-top: 10px;
        text-align: center;
        font-family: 'Hanken Grotesk', sans-serif;
        animation: fadeIn 0.3s ease-in;
    `;
    errorElement.textContent = 'Por favor selecciona una talla';
    
    
    const sizeSection = document.querySelector('.size-section');
    if (sizeSection) {
        sizeSection.appendChild(errorElement);
    }
    
    
    if (!document.getElementById('error-styles')) {
        const style = document.createElement('style');
        style.id = 'error-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

function hideSizeError() {
    const errorElement = document.getElementById('size-error-message');
    if (errorElement) {
        errorElement.remove();
    }
}




function addToCart() {
    const selectedSize = document.querySelector('.size-option.selected');
    const selectedColor = document.querySelector('.color-option.selected');
    const quantity = parseInt(document.getElementById('quantity').textContent);
    const productId = getProductIdFromURL();
    const product = products.find(p => p.id === productId) || products[0];
    
    if (!selectedSize) {
        showSizeError();
        return;
    }
    
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && 
        item.size === selectedSize.textContent && 
        item.color === selectedColor.style.background
    );
    
    if (existingItemIndex !== -1) {
        
        cart[existingItemIndex].quantity += quantity;
    } else {
        
        cart.push({
            id: productId,
            name: product.name,
            placeholder: product.placeholder,
            price: product.price,
            size: selectedSize.textContent,
            color: selectedColor.style.background,
            quantity: quantity
        });
    }
    
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    
    showNotification(`${product.name} agregado al carrito\nTalla: ${selectedSize.textContent}\nCantidad: ${quantity}`);
    
    
    setTimeout(() => {
        window.location.href = "carrito.html";
    }, 1500);
}


function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    if (!cartItemsContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message" style="text-align: center; padding: 40px 20px;">
                <p style="font-family: 'Hanken Grotesk', sans-serif; color: #666; margin-bottom: 20px;">Tu carrito está vacío</p>
                <button class="action-btn continue-shopping" onclick="goToProducts()">Ir a Productos</button>
            </div>
        `;
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image" style="background: ${item.color};">
                <div class="cart-item-image-placeholder" style="color: ${item.color === '#fff' || item.color === '#ffffff' ? '#102134' : 'white'};">${item.placeholder}</div>
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-size">Talla ${item.size}</div>
                <div class="cart-item-price">$${item.price.toLocaleString('es-CO')}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="decreaseCartQuantity(${index})">-</button>
                    <div class="quantity-value">${item.quantity}</div>
                    <button class="quantity-btn" onclick="increaseCartQuantity(${index})">+</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    updateCartTotals();
}


function increaseCartQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index]) {
        cart[index].quantity += 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
    }
}


function decreaseCartQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index]) {
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            
            cart.splice(index, 1);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
    }
}


function updateCartTotals() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;
    
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    
    const iva = Math.round(subtotal * 0.19);
    const retefuente = Math.round(subtotal * 0.025);
    const total = subtotal + iva - retefuente;
    
    
    const formatCurrency = (value) => {
        return '$' + value.toLocaleString('es-CO');
    };
    
    
    const subtotalElement = document.getElementById('subtotal');
    const ivaElement = document.getElementById('iva');
    const retefuenteElement = document.getElementById('retefuente');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement) subtotalElement.textContent = formatCurrency(subtotal);
    if (ivaElement) ivaElement.textContent = formatCurrency(iva);
    if (retefuenteElement) retefuenteElement.textContent = formatCurrency(retefuente);
    if (totalElement) totalElement.textContent = formatCurrency(total);
}


function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío. Agrega productos antes de pagar.', true);
        return;
    }
    
    
    window.location.href = "pagos.html";
}




function toggleCategory(element) {
    document.querySelectorAll('.category-header').forEach(header => header.classList.remove('active'));
    element.classList.add('active');

    document.querySelectorAll('.filter-options, .price-section, .sort-section').forEach(sec => sec.style.display = 'none');

    const text = element.textContent.trim();
    if (text.includes('Camisas')) document.getElementById('camisas-options').style.display = 'flex';
    else if (text.includes('Pantalones')) document.getElementById('pantalones-options').style.display = 'flex';
    else if (text.includes('Uniformes')) document.getElementById('uniformes-options').style.display = 'flex';
    else if (text.includes('Chaquetas')) document.getElementById('chaquetas-options').style.display = 'flex';
    else if (text.includes('Precio')) document.getElementById('precio-options').style.display = 'block';
    else if (text.includes('Ordenar')) document.getElementById('ordenar-options').style.display = 'block';
}
function toggleFilter(element) { element.classList.toggle('selected'); }
function selectSort(element) {
    document.querySelectorAll('.sort-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
}





function resetFilters() {
    
    document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.classList.remove('selected');
    });
    
    
    document.querySelectorAll('.sort-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    
    document.querySelectorAll('.price-input').forEach(input => {
        input.value = "";
    });
    
    
    document.querySelectorAll('.category-header').forEach(header => {
        header.classList.remove('active');
    });
    
    
    const firstCategory = document.querySelector('.category-header');
    if (firstCategory) {
        firstCategory.classList.add('active');
    }
    
    
    document.querySelectorAll('.filter-options, .price-section, .sort-section').forEach(section => {
        section.style.display = 'none';
    });
    
    
    const camisasOptions = document.getElementById('camisas-options');
    if (camisasOptions) {
        camisasOptions.style.display = 'flex';
    }
}




function loadFilteredProducts() {
    if (!window.location.pathname.includes('productos')) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const filters = urlParams.get('filters')?.split(",") || [];
    const sort = urlParams.get('sort') || "";
    const min = parseInt(urlParams.get('min')) || 0;
    const max = parseInt(urlParams.get('max')) || Infinity;
    
    let filtered = [...products];
    
    
    if (filters.length) {
        filtered = filtered.filter(p => filters.some(f => 
            p.name.includes(f) || p.category.includes(f) || p.description.includes(f)
        ));
    }

    


function loadProductsWithFilters() {
    if (!window.location.pathname.includes('productos')) return;

    const urlParams = new URLSearchParams(window.location.search);
    const hasFilters = urlParams.toString().length > 0;
    
    if (hasFilters) {
        
        sessionStorage.setItem('lastPage', 'filtros');
        sessionStorage.setItem('hasFilters', 'true');
        
        
        loadFilteredProducts();
    } else {
        sessionStorage.removeItem('hasFilters');
    }
}


document.addEventListener('DOMContentLoaded', function() {
    loadProductData();
    loadProductsWithFilters(); 
    loadCartItems();

    
});
    
    
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
    
    
    if (sort.includes("Menor")) filtered.sort((a, b) => a.price - b.price);
    else if (sort.includes("Mayor")) filtered.sort((a, b) => b.price - a.price);
    else if (sort.includes("Relevantes")) {
        
        filtered.sort((a, b) => a.id - b.id);
    }
    
    
    const grid = document.querySelector('.products-grid');
    if (grid) {
        grid.innerHTML = "";
        
        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="no-products" style="grid-column: 1 / -1; text-align: center; padding: 40px 20px;">
                    <p style="font-family: 'Hanken Grotesk', sans-serif; color: #666; margin-bottom: 20px;">
                        No se encontraron productos con los filtros seleccionados.
                    </p>
                    <button class="filter-btn" onclick="resetFiltersAndGo()">
                        Reiniciar Filtros
                    </button>
                </div>
            `;
            return;
        }
        
        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = "product-card";
            card.setAttribute("data-id", p.id);
            card.innerHTML = `
                <div class="product-image">
                    <div class="product-placeholder">${p.placeholder}</div>
                </div>
                <div class="product-info">
                    <div class="product-name">${p.name}</div>
                    <div class="product-price">$${p.price.toLocaleString("es-CO")}</div>
                </div>`;
            card.addEventListener('click', () => showProductDetails(p.name, p.price, p.id));
            grid.appendChild(card);
        });
    }
}




function resetFiltersAndGo() {
    
    const newUrl = window.location.pathname;
    history.pushState({}, "", newUrl);
    
    
    loadFilteredProducts();
}






function selectPersonType(type) {
    document.getElementById('natural-person').classList.remove('selected');
    document.getElementById('legal-person').classList.remove('selected');
    document.getElementById(type + '-person').classList.add('selected');
}


function selectPaymentMethod(method) {
    
    document.querySelectorAll('.method-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector(`.method-tab[onclick="selectPaymentMethod('${method}')"]`).classList.add('active');
    
    
    if (method === 'card') {
        document.getElementById('card-payment').style.display = 'block';
        document.getElementById('pse-payment').style.display = 'none';
    } else {
        document.getElementById('card-payment').style.display = 'none';
        document.getElementById('pse-payment').style.display = 'block';
    }
}


function selectCardType(type) {
    
    document.querySelectorAll('.card-type').forEach(card => {
        card.classList.remove('selected');
    });
    
    
    document.getElementById(type + '-card').classList.add('selected');
}


function redirectToBank() {
    const bank = document.getElementById('bank-select').value;
    if (!bank) {
        showNotification('Por favor selecciona un banco', true);
        return;
    }
    
    
    showNotification(`Redirigiendo a ${bank} para completar el pago...`);
    
    
    setTimeout(() => {
        showSuccess();
    }, 2000);
}


function showSuccess() {
    document.getElementById('payment-success').classList.add('active');
}


function closeSuccess() {
    document.getElementById('payment-success').classList.remove('active');
    
    localStorage.removeItem('cart');
    window.location.href = "home.html";
}


function formatCardNumber(input) {
    
    let value = input.value.replace(/\D/g, '');
    
    
    if (value.length > 16) {
        value = value.slice(0, 16);
    }
    
    
    let formatted = '';
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formatted += ' ';
        }
        formatted += value[i];
    }
    
    
    input.value = formatted;
}


function validateCardForm(e) {
    e.preventDefault();
    
    
    const cardNumber = this.querySelector('input[placeholder="1234 5678 9012 3456"]').value.replace(/\s/g, '');
    const thru = this.querySelector('input[placeholder="MM/AA"]').value;
    const cvc = this.querySelector('input[placeholder="123"]').value;
    
    if (cardNumber.length !== 16) {
        showNotification('El número de tarjeta debe tener 16 dígitos', true);
        return;
    }
    
    if (!/^\d{2}\/\d{2}$/.test(thru)) {
        showNotification('Formato de fecha inválido. Use MM/AA', true);
        return;
    }
    
    if (cvc.length !== 3) {
        showNotification('El CVC debe tener 3 dígitos', true);
        return;
    }
    
    
    showNotification('Procesando pago...');
    
    setTimeout(() => {
        
        showSuccess();
    }, 2000);
}


function initPagosPage() {
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;
    
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    
    const iva = Math.round(subtotal * 0.19);
    const retefuente = Math.round(subtotal * 0.025);
    const total = subtotal + iva - retefuente;
    
    
    const formattedTotal = new Intl.NumberFormat('es-CO', {
        style: 'currency', currency: 'COP', minimumFractionDigits: 0
    }).format(total);
    
    document.getElementById('total-amount').textContent = formattedTotal;
    
    
    selectPersonType('natural');

    
    selectCardType('visa');
    
    
    const cardInput = document.querySelector('input[placeholder="1234 5678 9012 3456"]');
    if (cardInput) {
        cardInput.addEventListener('input', function() {
            formatCardNumber(this);
        });
    }
    
    const cardForm = document.getElementById('card-form');
    if (cardForm) {
        cardForm.addEventListener('submit', validateCardForm);
    }
}






function editAvatar() {
    showNotification('Funcionalidad para editar avatar en desarrollo');
}

function editProfile() {
    showNotification('Funcionalidad para editar perfil en desarrollo');
}


function editTarget() {
    const modal = document.getElementById('targetModal');
    const currentTarget = document.getElementById('target-amount').textContent;
    document.getElementById('targetInput').value = currentTarget;
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('targetModal').classList.remove('active');
}

function saveTarget() {
    const newTarget = document.getElementById('targetInput').value;
    if (newTarget && !isNaN(newTarget) && newTarget > 0) {
        document.getElementById('target-amount').textContent = newTarget;
        localStorage.setItem('userTarget', newTarget);
        closeModal();
        
        
        showNotification('Meta actualizada correctamente');
    } else {
        showNotification('Por favor ingresa un valor válido', true);
    }
}


function calculatePoints() {
    
    const purchases = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
    let totalSpent = 0;
    
    purchases.forEach(purchase => {
        totalSpent += purchase.total;
    });
    
    
    const points = Math.floor(totalSpent / 50000) * 10;
    document.getElementById('points-count').textContent = points;
    
    
    document.getElementById('purchases-count').textContent = purchases.length;
    
    
    localStorage.setItem('userPoints', points);
}


function sendMessage() {
    const messageText = document.getElementById('message-text').value.trim();
    
    if (!messageText) {
        showNotification('Por favor escribe un mensaje', true);
        return;
    }
    
    
    showNotification('Mensaje enviado a MADY\'SB. Te contactaremos pronto.');
    document.getElementById('message-text').value = '';
    
    
    console.log('Mensaje enviado:', messageText);
    
    
}


function loadProfileData() {
    
    const savedTarget = localStorage.getItem('userTarget');
    if (savedTarget) {
        document.getElementById('target-amount').textContent = savedTarget;
    }
    
    
    const savedPoints = localStorage.getItem('userPoints');
    if (savedPoints) {
        document.getElementById('points-count').textContent = savedPoints;
    } else {
        calculatePoints();
    }
    
    
    const purchases = JSON.parse(localStorage.getItem('purchaseHistory')) || [];
    document.getElementById('purchases-count').textContent = purchases.length;
    
    
    const userData = JSON.parse(localStorage.getItem('userData')) || {};
    if (userData.name) document.getElementById('profile-name').textContent = userData.name;
    if (userData.email) document.getElementById('profile-email').textContent = userData.email;
    if (userData.phone) document.getElementById('profile-phone').textContent = userData.phone;
    if (userData.id) document.getElementById('profile-id').textContent = userData.id;
    if (userData.address) document.getElementById('profile-address').textContent = userData.address;
    if (userData.avatarInitial) document.getElementById('profile-avatar').textContent = userData.avatarInitial;
}




document.addEventListener('DOMContentLoaded', function() {
    loadProductData();
    loadFilteredProducts();
    loadCartItems();

    
    if (window.location.pathname.includes('pagos')) {
        initPagosPage();
    }
    
    
    if (window.location.pathname.includes('perfil')) {
        loadProfileData();
    }

    document.addEventListener('keydown', function(event) { if (event.key === 'Escape') closeMenu(); });

    const sideMenu = document.getElementById('sideMenu');
    if (sideMenu) sideMenu.addEventListener('scroll', e => e.stopPropagation());

    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            const productName = this.querySelector('.product-name').textContent;
            const productPrice = this.querySelector('.product-price').textContent;
            const productId = this.getAttribute('data-id') || (index + 1);
            showProductDetails(productName, productPrice, productId);
        });
    });

    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const sections = ['home', 'products', 'cart', 'profile'];
            navigateTo(sections[index]);
        });
    });

    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('mouseenter', () => item.style.transform = 'translateY(-10px) scale(1.02)');
        item.addEventListener('mouseleave', () => item.style.transform = 'translateY(0) scale(1)');
    });
});









let navigationHistory = [];


function goToProductsFromFilters() {
    
    navigationHistory.push({
        page: 'filtros',
        timestamp: Date.now()
    });
    
    
    applyFilters();
}


function applyFilters() {
    const selectedFilters = Array.from(document.querySelectorAll('.filter-tag.selected')).map(el => el.textContent);
    const selectedSort = document.querySelector('.sort-option.selected')?.textContent || "";
    const minPrice = document.querySelector('#precio-options .price-input:nth-child(1)')?.value || "";
    const maxPrice = document.querySelector('#precio-options .price-input:nth-child(2)')?.value || "";

    const params = new URLSearchParams();
    if (selectedFilters.length) params.set("filters", selectedFilters.join(","));
    if (selectedSort) params.set("sort", selectedSort);
    if (minPrice) params.set("min", minPrice);
    if (maxPrice) params.set("max", maxPrice);

    
    window.location.href = "productos.html?" + params.toString();
}


function goBackFromProducts() {
    
    const lastPage = navigationHistory[navigationHistory.length - 1];
    
    if (lastPage && lastPage.page === 'filtros') {
        
        navigationHistory.pop();
        
        window.location.href = "filtros.html";
    } else {
        
        window.history.back();
    }
}


function goToProducts() {
    
    navigationHistory.push({
        page: 'productos',
        timestamp: Date.now()
    });
    
    window.location.href = "productos.html";
}


function goToFilters() {
    
    navigationHistory.push({
        page: 'filtros',
        timestamp: Date.now()
    });
    
    window.location.href = "filtros.html";
}






function goToFilters() {
    
    const currentParams = new URLSearchParams(window.location.search);
    sessionStorage.setItem('lastPage', 'productos');
    sessionStorage.setItem('productosParams', currentParams.toString());
    
    window.location.href = "filtros.html";
}


function goBackFromFilters() {
    const lastPage = sessionStorage.getItem('lastPage');
    
    if (lastPage === 'productos') {
        const params = sessionStorage.getItem('productosParams');
        if (params) {
            window.location.href = "productos.html?" + params;
        } else {
            window.location.href = "productos.html";
        }
    } else {
        window.history.back();
    }
}