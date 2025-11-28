/* --- CONFIGURACIÓN --- */
// NOTA: El formato es código de país sin el símbolo "+" seguido del número.
const whatsappNumber = "50370404773"; 

/* --- BASE DE DATOS DE PRODUCTOS --- */
const products = [
    {
        id: 1,
        name: "PLC Siemens S7-1200",
        price: 350.00,
        image: "https://images.unsplash.com/photo-1580982327559-c1202864eb05?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "Sensor Inductivo Industrial M12",
        price: 25.50,
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "Motor Paso a Paso NEMA 23",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1563729858523-28eb5638c644?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "Variador de Frecuencia 2HP",
        price: 180.00,
        image: "https://images.unsplash.com/photo-1622675235450-482a52701b2a?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        name: "Kit Arduino Industrial Mega",
        price: 60.00,
        image: "https://images.unsplash.com/photo-1555664424-778a6902201b?auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        name: "Fuente de Poder Riel DIN 24V",
        price: 40.00,
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=500&q=60"
    }
];

let cart = [];

/* --- FUNCIONES PRINCIPALES --- */

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    initScrollAnimations();
});

// 1. Renderizar Productos
function renderProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <div class="product-title">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-btn" onclick="addToCart(${product.id})">Agregar al Carrito</button>
            </div>
        </div>
    `).join('');
}

// 2. Lógica del Carrito
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
    
    // Feedback visual en el botón (opcional pero recomendado)
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "✓ Agregado";
    btn.style.backgroundColor = "#25D366";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = ""; 
    }, 1000);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    // Actualizar contador
    document.getElementById('cart-count').innerText = cart.length;

    // Actualizar Modal
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const whatsappBtn = document.getElementById('whatsapp-btn');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Tu carrito está vacío.</p>";
        cartTotalElement.innerText = "$0.00";
        whatsappBtn.classList.add('disabled');
        whatsappBtn.href = "#";
        whatsappBtn.style.opacity = "0.5";
        whatsappBtn.style.pointerEvents = "none";
    } else {
        let total = 0;
        cartItemsContainer.innerHTML = cart.map((item, index) => {
            total += item.price;
            return `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <div>
                        <span>$${item.price.toFixed(2)}</span>
                        <span class="remove-btn" onclick="removeFromCart(${index})">×</span>
                    </div>
                </div>
            `;
        }).join('');
        
        cartTotalElement.innerText = `$${total.toFixed(2)}`;
        whatsappBtn.style.opacity = "1";
        whatsappBtn.style.pointerEvents = "auto";
        
        generateWhatsAppLink(total);
    }
}

// 3. Generar Enlace WhatsApp
function generateWhatsAppLink(total) {
    let message = "Hola Sky Automation, estoy interesado en el siguiente pedido:%0A%0A";
    
    // Contar duplicados para un mensaje más limpio (opcional)
    cart.forEach(item => {
        message += `• ${item.name} - $${item.price}%0A`;
    });

    message += `%0A*TOTAL A PAGAR: $${total.toFixed(2)}*`;
    message += "%0A%0AQuedo atento para coordinar el pago y la entrega.";

    const url = `https://wa.me/${whatsappNumber}?text=${message}`;
    document.getElementById('whatsapp-btn').href = url;
}

// 4. Control del Modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    // Alternar entre flex y none
    modal.style.display = (getComputedStyle(modal).display === 'flex') ? 'none' : 'flex';
}

// Cerrar al dar click fuera
document.getElementById('cart-modal').addEventListener('click', function(e) {
    if (e.target === this) toggleCart();
});

// 5. Animaciones al hacer Scroll (Intersection Observer)
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
}