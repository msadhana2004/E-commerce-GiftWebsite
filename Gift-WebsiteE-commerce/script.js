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


let cart = JSON.parse(localStorage.getItem("cart")) || [];

function formatPrice(price) {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}

function displayProducts(items) {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    items.forEach(item => {
        grid.innerHTML += `
        <div class="col-md-4">
            <div class="card shadow-sm h-100">
                <img src="${item.image}" class="card-img-top">
                <div class="card-body text-center">
                    <h5>${item.name}</h5>
                    <p>${formatPrice(item.price)}</p>
                    <button class="btn btn-primary w-100" onclick="addToCart(${item.id})">
                        Add To Cart
                    </button>
                </div>
            </div>
        </div>`;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showToast(product.name + " added to cart 🛒");
}

function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalQty;
}

function searchGifts() {
    const term = document.getElementById("searchInput").value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(term)
    );
    displayProducts(filtered);
}

function filterCategory(category) {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
}

function showAll() {
    displayProducts(products);
}

function showToast(message) {
    const toastEl = document.getElementById("cartToast");
    const toastMsg = document.getElementById("toastMessage");

    toastMsg.textContent = message;
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
}

document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
    updateCartCount();

    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("input", searchGifts);
});
