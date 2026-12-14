// فتح وإغلاق القائمة
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

// السلة
let cart = [];

function openCart() {
    document.getElementById("cart-sidebar").classList.add("active");
    document.getElementById("cart-overlay").classList.add("active");
}

function closeCart() {
    document.getElementById("cart-sidebar").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
}

// إضافة منتج
function addToCart(name, price) {
    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    showCart();
    openCart();
}

// عرض السلة
function showCart() {
    let items = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    items.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        items.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>$${item.price * item.quantity}</p>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeProduct(${index})">X</button>
            </div>
        `;
    });

    if (cart.length === 0) {
        items.innerHTML = "Your cart is empty.";
    }

    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = "$" + total;
}

// تغيير الكمية
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }

    showCart();
}

// حذف منتج
function removeProduct(index) {
    cart.splice(index, 1);
    showCart();
}

// تفريغ السلة
function clearCart() {
    cart = [];
    showCart();
}

// إتمام الشراء
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for shopping!");
        cart = [];
        showCart();
        closeCart();
    }
}

// نموذج التواصل
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Message sent successfully!");
    this.reset();
});