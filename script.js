// BASE DE DATOS SIMULADA - MENÚ COMPLETO RAÍCES CAFÉ
const catalog = [
    { id: 1, name: 'Espresso', price: 40, category: 'Bebidas Calientes', allowExtras: true },
    { id: 2, name: 'Espresso cortado', price: 45, category: 'Bebidas Calientes', allowExtras: true },
    { id: 3, name: 'Mexicano', price: 45, category: 'Bebidas Calientes', allowExtras: true },
    { id: 4, name: 'Mexicano cortado', price: 50, category: 'Bebidas Calientes', allowExtras: true },
    { id: 5, name: 'Long black', price: 45, category: 'Bebidas Calientes', allowExtras: true },
    { id: 6, name: 'Flat white', price: 50, category: 'Bebidas Calientes', allowExtras: true },
    { id: 7, name: 'Capuccino', price: 50, category: 'Bebidas Calientes', allowExtras: true },
    { id: 8, name: 'Latte', price: 65, category: 'Bebidas Calientes', allowExtras: true },
    { id: 9, name: 'Chocolate', price: 65, category: 'Bebidas Calientes', allowExtras: true },
    { id: 10, name: 'Moka', price: 70, category: 'Bebidas Calientes', allowExtras: true },
    { id: 11, name: 'Chai latte', price: 65, category: 'Bebidas Calientes', allowExtras: true },
    { id: 12, name: 'Dirty chai', price: 70, category: 'Bebidas Calientes', allowExtras: true },
    { id: 13, name: 'Taro latte', price: 65, category: 'Bebidas Calientes', allowExtras: true },
    { id: 14, name: 'Té', price: 35, category: 'Bebidas Calientes', allowExtras: false },
    
    { id: 15, name: 'Mexicano', price: 50, category: 'Bebidas Frías', allowExtras: true },
    { id: 16, name: 'Latte', price: 65, category: 'Bebidas Frías', allowExtras: true },
    { id: 17, name: 'Moka', price: 70, category: 'Bebidas Frías', allowExtras: true },
    { id: 18, name: 'Dirty chai', price: 70, category: 'Bebidas Frías', allowExtras: true },
    { id: 19, name: 'Espresso tonic', price: 55, category: 'Bebidas Frías', allowExtras: true },
    { id: 20, name: 'Honey mexicano', price: 60, category: 'Bebidas Frías', allowExtras: true },
    { id: 21, name: 'Taro latte', price: 70, category: 'Bebidas Frías', allowExtras: true },
    
    { id: 22, name: 'Naranja', price: 60, category: 'Cold Brew', allowExtras: false },
    { id: 23, name: 'Piña', price: 60, category: 'Cold Brew', allowExtras: false },
    { id: 24, name: 'Tónico', price: 60, category: 'Cold Brew', allowExtras: false },
    { id: 25, name: 'Dafara', price: 80, category: 'Cold Brew', allowExtras: false },

    { id: 26, name: 'Mictlán Coldbrew', price: 60, category: 'Coctelería', allowExtras: false },
    { id: 27, name: 'Irlandés', price: 70, category: 'Coctelería', allowExtras: false },
    { id: 28, name: 'Quita Penas', price: 60, category: 'Coctelería', allowExtras: false },
    { id: 29, name: 'Perro Dorado', price: 70, category: 'Coctelería', allowExtras: false },

    { id: 30, name: 'Aeropress', price: 60, category: 'Brew Bar', allowExtras: false },
    { id: 31, name: 'Simplify', price: 55, category: 'Brew Bar', allowExtras: false },
    { id: 32, name: 'Prensa Francesa', price: 55, category: 'Brew Bar', allowExtras: false },
    { id: 33, name: 'V60', price: 55, category: 'Brew Bar', allowExtras: false }
];

const categories = ['Bebidas Calientes', 'Bebidas Frías', 'Cold Brew', 'Coctelería', 'Brew Bar', 'Postres'];
let currentCategory = 'Bebidas Calientes';

// VARIABLES PRINCIPALES DEL SISTEMA
let cart = [];
let selectedProductTemp = null;
let selectedExtrasTemp = [];

// VARIABLES PARA EL CORTE DE CAJA (AQUÍ ESTÁ LA MAGIA)
let ventasDelDia = [];
let gastosDelDia = 0; 
let finalTotalGlobal = 0; 

// RENDERIZAR CATEGORÍAS
function renderCategories() {
    const container = document.getElementById('categories-container');
    container.innerHTML = '';
    categories.forEach(cat => {
        const isActive = cat === currentCategory ? 'active' : '';
        container.innerHTML += `<button class="category-btn ${isActive}" onclick="changeCategory('${cat}')">${cat}</button>`;
    });
}

function changeCategory(category) {
    currentCategory = category;
    renderCategories();
    renderProducts();
}

// RENDERIZAR PRODUCTOS
function renderProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    if (currentCategory === 'Postres') {
        grid.innerHTML = `
            <div class="product-card card-special" onclick="openDessertModal()">
                <div class="product-name">+ Agregar Postre</div>
                <div class="product-price">Ingresar manual</div>
            </div>`;
    } else {
        const filtered = catalog.filter(p => p.category === currentCategory);
        filtered.forEach(prod => {
            grid.innerHTML += `
                <div class="product-card" onclick="handleProductClick(${prod.id})">
                    <div class="product-name">${prod.name}</div>
                    <div class="product-price">$${prod.price.toFixed(2)}</div>
                </div>`;
        });
    }
}

// LOGICA DE CLICS Y MODALES
function handleProductClick(id) {
    const product = catalog.find(p => p.id === id);
    if (product.allowExtras) {
        selectedProductTemp = product;
        selectedExtrasTemp = [];
        document.querySelectorAll('.extra-btn').forEach(btn => btn.classList.remove('selected'));
        document.getElementById('extras-modal').style.display = 'flex';
    } else {
        addToCart(product, []);
    }
}

function toggleExtra(btn, extraName) {
    btn.classList.toggle('selected');
    if (selectedExtrasTemp.includes(extraName)) {
        selectedExtrasTemp = selectedExtrasTemp.filter(e => e !== extraName);
    } else {
        selectedExtrasTemp.push(extraName);
    }
}

function confirmProduct() {
    addToCart(selectedProductTemp, selectedExtrasTemp);
    closeModal('extras-modal');
}

// LÓGICA DE POSTRES MANUALES
function openDessertModal() {
    document.getElementById('postre-nombre').value = '';
    document.getElementById('postre-precio').value = '';
    document.getElementById('dessert-modal').style.display = 'flex';
}

function confirmManualDessert() {
    const nombre = document.getElementById('postre-nombre').value.trim();
    const precio = parseFloat(document.getElementById('postre-precio').value);

    if (!nombre || isNaN(precio) || precio <= 0) {
        alert("Por favor ingresa un nombre y un precio válido.");
        return;
    }

    const customDessert = {
        id: 'postre_' + Date.now(),
        name: nombre,
        price: precio,
        category: 'Postres',
        isDessert: true 
    };

    addToCart(customDessert, []);
    closeModal('dessert-modal');
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// LÓGICA DEL CARRITO
function addToCart(product, extras) {
    cart.push({ id: Date.now(), product: product, extras: extras });
    updateCart();
}

function removeFromCart(cartId) {
    cart = cart.filter(item => item.id !== cartId);
    updateCart();
}

function updateCart() {
    const ticketDiv = document.getElementById('ticket-items');
    ticketDiv.innerHTML = '';
    let subtotal = 0;
    let latteCount = 0;

    if (cart.length === 0) {
        ticketDiv.innerHTML = '<div class="empty-cart-msg">No hay productos en la cuenta</div>';
    }

    cart.forEach(item => {
        let itemTotal = item.product.price;
        let extrasHtml = '';
        
        if (item.extras && item.extras.length > 0) {
            item.extras.forEach(extra => {
                itemTotal += 15;
                extrasHtml += `<div style="font-size:12px; color:var(--border); margin-left:22px; margin-top:-8px; font-weight:600;">+ ${extra} ($15)</div>`;
            });
        }

        if (item.product.name === 'Latte') latteCount++;

        subtotal += itemTotal;

        ticketDiv.innerHTML += `
            <div style="padding: 5px 0;">
                <div class="ticket-item" style="border:none; padding-bottom:5px;">
                    <div><span class="delete-btn" onclick="removeFromCart(${item.id})">×</span> ${item.product.name}</div>
                    <div>$${itemTotal.toFixed(2)}</div>
                </div>
                ${extrasHtml}
            </div>`;
    });

    let discount = 0;
    const promoAlert = document.getElementById('promo-alert');
    if (latteCount >= 3) {
        let freeLattes = Math.floor(latteCount / 3);
        discount = freeLattes * 65; 
        promoAlert.style.display = 'block';
        promoAlert.innerText = `¡Lunes de Latte 3x2 aplicado! (-$${discount.toFixed(2)})`;
    } else {
        promoAlert.style.display = 'none';
    }

    let finalTotal = subtotal - discount;
    
    // AQUÍ SE GUARDA EL TOTAL GLOBAL PARA EL CORTE
    finalTotalGlobal = finalTotal; 
    
    document.getElementById('total-price').innerText = `$${finalTotal.toFixed(2)}`;
    document.getElementById('cart-count').innerText = cart.length;
}

// FUNCIÓN DE COBRAR (GUARDA EL HISTORIAL)
function cobrar(metodo) {
    if (cart.length === 0) return alert("La cuenta está vacía");
    
    // Guardar la venta en el historial diario
    ventasDelDia.push({
        idVenta: Date.now(),
        metodoPago: metodo,
        total: finalTotalGlobal,
        articulos: [...cart] // Copia exacta de los artículos
    });

    alert(`Cobro procesado con éxito vía ${metodo}.`);
    
    // Limpiar la cuenta
    cart = [];
    updateCart();
    if(window.innerWidth <= 768) toggleCart();
}

function toggleCart() {
    document.getElementById('ticket-section').classList.toggle('open');
}

// FUNCIÓN DE GASTOS
function registrarGasto() {
    let monto = prompt("¿Cuánto efectivo vas a retirar de la caja para el gasto?");
    if (monto && !isNaN(monto) && parseFloat(monto) > 0) {
        gastosDelDia += parseFloat(monto);
        
        // Si el modal de corte está abierto, actualizarlo en tiempo real
        if(document.getElementById('corte-modal').style.display === 'flex') {
            generarCorteDeCaja();
        } else {
            alert(`Gasto de $${parseFloat(monto).toFixed(2)} registrado con éxito.`);
        }
    }
}

// LÓGICA DEL CORTE DE CAJA
function generarCorteDeCaja() {
    let totalEfectivo = 0, totalTransfer = 0, totalTarjeta = 0;
    let qtyPostres = 0, ventaBrutaPostres = 0;
    let conteoProductos = {}; 

    // Recorrer todas las ventas del día guardadas
    ventasDelDia.forEach(venta => {
        if (venta.metodoPago === 'Efectivo') totalEfectivo += venta.total;
        if (venta.metodoPago === 'Transferencia') totalTransfer += venta.total;
        if (venta.metodoPago === 'Tarjeta') totalTarjeta += venta.total;

        // Recorrer los artículos de cada venta
        venta.articulos.forEach(item => {
            let nombreProd = item.product.name;
            let esPostre = (item.product.category === 'Postres' || item.product.isDessert);

            // 1. Matemáticas de Mariana
            if (esPostre) {
                qtyPostres++;
                ventaBrutaPostres += item.product.price;
            }

            // 2. Conteo de artículos vendidos
            if (conteoProductos[nombreProd]) {
                conteoProductos[nombreProd]++;
            } else {
                conteoProductos[nombreProd] = 1;
            }
        });
    });

    let totalVentas = totalEfectivo + totalTransfer + totalTarjeta;
    let comisionRaices = qtyPostres * 10;
    let pagoMariana = ventaBrutaPostres - comisionRaices;
    
    // Matemáticas de Caja
    let fondoInicial = 500;
    let efectivoEsperado = fondoInicial + totalEfectivo - gastosDelDia;

    // INYECTAR DATOS EN EL HTML
    document.getElementById('corte-efectivo').innerText = `$${totalEfectivo.toFixed(2)}`;
    document.getElementById('corte-transfer').innerText = `$${totalTransfer.toFixed(2)}`;
    document.getElementById('corte-tarjeta').innerText = `$${totalTarjeta.toFixed(2)}`;
    document.getElementById('corte-total-ventas').innerText = `$${totalVentas.toFixed(2)}`;

    document.getElementById('corte-postres-qty').innerText = qtyPostres;
    document.getElementById('corte-postres-bruto').innerText = `$${ventaBrutaPostres.toFixed(2)}`;
    document.getElementById('corte-comision').innerText = `+$${comisionRaices.toFixed(2)}`;
    document.getElementById('corte-pago-mariana').innerText = `$${pagoMariana.toFixed(2)}`;

    document.getElementById('corte-efectivo-cajon').innerText = `$${totalEfectivo.toFixed(2)}`;
    document.getElementById('corte-gastos').innerText = `-$${gastosDelDia.toFixed(2)}`;
    document.getElementById('corte-efectivo-esperado').innerText = `$${efectivoEsperado.toFixed(2)}`;

    // LISTA DE PRODUCTOS VENDIDOS
    let listaHTML = '';
    for (let producto in conteoProductos) {
        listaHTML += `<div class="corte-row"><span>${producto}</span> <span>x${conteoProductos[producto]}</span></div>`;
    }
    if (listaHTML === '') {
        listaHTML = `<div class="corte-row"><span style="color: var(--border);">Aún no hay ventas registradas</span></div>`;
    }
    document.getElementById('corte-lista-productos').innerHTML = listaHTML;

    // Mostrar el Modal
    document.getElementById('corte-modal').style.display = 'flex';
}

// Inicializar la vista
renderCategories();
renderProducts();
updateCart();