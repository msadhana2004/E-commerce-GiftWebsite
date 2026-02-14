// ======= Sample Cart Data =======
// Replace this with localStorage retrieval if needed
let cart = JSON.parse(localStorage.getItem("cart")) || [
    { id: 1, name: "Birthday Cake Gift", price: 1499, qty: 1 },
    { id: 2, name: "Personalized Mug", price: 499, qty: 2 }
];

// ======= DOM Elements =======
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// ======= Display Cart Function =======
function displayCart() {
    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <tr>
                <td colspan="5">Your cart is empty.</td>
            </tr>
        `;
        cartTotal.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        total += subtotal;

        cartItems.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>
                    <input type="number" min="1" value="${item.qty}" onchange="updateQty(${index}, this.value)">
                </td>
                <td>₹${subtotal}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button>
                </td>
            </tr>
        `;
    });

    cartTotal.textContent = total;
}

// ======= Update Quantity =======
function updateQty(index, value) {
    const qty = parseInt(value);
    if (qty < 1) return;
    cart[index].qty = qty;
    saveCart();
    displayCart();
}

// ======= Remove Item =======
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

// ======= Checkout Function =======
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert(`Checkout successful! Total: ₹${cartTotal.textContent}`);
    cart = [];
    saveCart();
    displayCart();
}

// ======= Save Cart to localStorage =======
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ======= Initialize =======
checkoutBtn.addEventListener("click", checkout);
displayCart();
