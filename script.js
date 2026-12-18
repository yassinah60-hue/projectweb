// ===== SIMPLE SCRIPT FOR ALL PAGES =====
// The cart is saved in the browser (localStorage) so it stays when you change pages.

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCount();
}

// Shows the number next to "Cart" in the menu
function updateCount() {
    var counter = document.getElementById("cart-count");
    if (counter) counter.textContent = getCart().length;
}

// Shows a small message at the bottom of the screen
function showMessage(text) {
    var box = document.createElement("div");
    box.className = "toast";
    box.textContent = text;
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2000);
}

// 1) "Add to Cart" buttons (any button with class add-btn)
document.querySelectorAll(".add-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        var cart = getCart();
        cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
        saveCart(cart);
        showMessage(button.dataset.name + " added to cart");
    });
});

// 2) "Add to Wishlist" button: click once to add, click again to remove
document.querySelectorAll(".wish-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        button.classList.toggle("active");
        if (button.classList.contains("active")) {
            showMessage("Added to wishlist");
        } else {
            showMessage("Removed from wishlist");
        }
    });
});

// 3) Buttons that open another page (button with data-link="page.html")
document.querySelectorAll("[data-link]").forEach(function (button) {
    button.addEventListener("click", function () {
        window.location.href = button.dataset.link;
    });
});

// 4) Cart page: show the items and the total
function showCart() {
    var list = document.getElementById("cart-items");
    if (!list) return; // not on the cart page
    var cart = getCart();
    var total = 0;
    list.innerHTML = "";
    if (cart.length === 0) {
        list.innerHTML = "<p>Your cart is empty.</p>";
    }
    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].price;
        list.innerHTML += '<div class="cart-row"><span>' + cart[i].name + '</span><span>$' +
            cart[i].price + ' <button onclick="removeItem(' + i + ')">Remove</button></span></div>';
    }
    document.getElementById("cart-total").textContent = "$" + total;
}

function removeItem(index) {
    var cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    showCart();
}

function clearCart() {
    saveCart([]);
    showCart();
}

function checkout() {
    if (getCart().length === 0) {
        showMessage("Your cart is empty");
        return;
    }
    clearCart();
    showMessage("Thank you for your order!");
}

// 5) Contact form: show a thank-you message instead of sending
var form = document.getElementById("contact-form");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        form.style.display = "none";
        document.getElementById("thanks").style.display = "block";
    });
}

updateCount();
showCart();
