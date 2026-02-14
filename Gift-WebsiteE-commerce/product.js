/* ======================================
   Product Data
====================================== */
const products = [
    { id: 1, name: "Birthday Cake Gift", category: "Birthday", price: 200, image: "./img/cake.jpg" },
    { id: 2, name: "Flower & Card Set", category: "Anniversary", price: 50, image: "./img/card.jpg" },
    { id: 3, name: "Personalized Mug", category: "Personalized", price: 140, image: "./img/61dUB6YDDNL._AC_UF350,350_QL80_.jpg" },
    { id: 4, name: "Festival Hamper", category: "Festival", price: 120, image: "./img/grop.webp" },
    { id: 5, name: "Birthday Balloon Set", category: "Birthday", price: 99, image: "./img/ballon.avif" },
    { id: 6, name: "Anniversary Chocolates", category: "Anniversary", price: 230, image: "./img/cjocolate.jpg" },
    { id: 7, name: "Jewelry Set", category: "Jewelry", price: 200, image: "./img/jewel.avif" },
    { id: 8, name: "Photo Frame", category: "PhotoFrame", price: 150, image: "./img/photo.jpg" },
    { id: 9, name: "Flowers", category: "Flowers", price: 100, image: "./img/fol.webp" }
];

/* ======================================
   Cart from localStorage
====================================== */
let cart = JSON.parse(localStorage.getItem('cart')) || [];

/* ======================================
   Display Products
====================================== */
function displayProducts(items) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    items.forEach(product => {
        const formattedPrice = product.price.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR'
        });

        const card = `
        <div class="col-md-4 mb-4">
            <div class="card gift-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body text-center">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${formattedPrice}</p>
                    <button class="btn btn-primary w-100" onclick="addToCart(${product.id})">
                        Add To Cart
                    </button>
                </div>
            </div>
        </div>
        `;
        grid.innerHTML += card;
    });
}

/* ======================================
   Add Product to Cart
====================================== */
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}

/* ======================================
   Search Products
====================================== */
function searchGifts() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(term)
    );
    displayProducts(filtered);
}

/* ======================================
   Filter by Category
====================================== */
function filterCategory(category) {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
}

/* ======================================
   Show All Products
====================================== */
function showAll() {
    displayProducts(products);
}

/* ======================================
   Page Load
====================================== */
document.addEventListener('DOMContentLoaded', () => {

    displayProducts(products);

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', searchGifts);
    }

});
