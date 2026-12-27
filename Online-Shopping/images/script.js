
// Product Details

let products = [
    {id: 1, name: "Liquid Foundation", price: 1200},
    {id: 2, name: "Matte Lipstick", price: 650},
    {id: 3, name: "Face Moisturizer", price: 950},
    {id: 4, name: "Luxury Perfume", price: 1800},
    {id: 5, name: "Hair Care Shampoo", price: 550},
    {id: 6, name: "Daily Sunscreen", price: 800}
];

// Shopping Cart

let cart = JSON.parse(localStorage.getItem("glowCart")) || [];

function addToCart(id) {

    let product = products.find(item => item.id === id);
    let existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCart();

    $("#cartMessage").text(product.name + " added to cart!").fadeIn();

    setTimeout(function() {
        $("#cartMessage").fadeOut();
    }, 2000);
}

// Update Cart

function updateCart() {

    let cartItems = document.getElementById("cartItems");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - Rs. ${item.price}</span>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;

    localStorage.setItem("glowCart", JSON.stringify(cart));
}

// Change Quantity

function changeQuantity(id, amount) {

    let item = cart.find(item => item.id === id);

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Remove Item

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Clear Cart

document.getElementById("clearCart").addEventListener("click", function() {

    cart = [];
    updateCart();

});

// Hamburger Menu

$("#menuBtn").click(function() {
    $("#menu").slideToggle();
});

$("nav a").click(function() {
    $("#menu").slideUp();
});

// Category Filtering

$(".category-btn").click(function() {

    let category = $(this).data("category");

    if (category === "All") {
        $(".product").show();
    } else {
        $(".product").hide();
        $('.product[data-category="' + category + '"]').show();
    }

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
});

// Search Products

function searchProducts() {

    let search = $("#searchInput").val().toLowerCase();

    $(".product").each(function() {

        let name = $(this).find("h3").text().toLowerCase();

        if (name.includes(search)) {
            $(this).show();
        } else {
            $(this).hide();
        }

    });
}

$("#searchBtn").click(searchProducts);

$("#searchInput").on("keyup", searchProducts);

// Login Popup

$("#loginBtn").click(function() {
    $("#loginForm").show();
    $("#signupForm").hide();
    $("#loginBox").css("display", "flex");
});

$("#closeLogin").click(function() {
    $("#loginBox").hide();
});

// Sign Up

$("#signupLink").click(function(event) {

    event.preventDefault();

    $("#loginForm").hide();
    $("#signupForm").show();

});

// Forgot Password

$("#forgotPassword").click(function(event) {

    event.preventDefault();
    alert("Please contact customer support to reset your password.");

});

// Login Form

$("#loginForm").submit(function(event) {

    event.preventDefault();
    alert("Login successful!");
    $("#loginBox").hide();

});

// Signup Form

$("#signupForm").submit(function(event) {

    event.preventDefault();
    alert("Account created successfully!");
    $("#loginBox").hide();

});

// Cart Button

$("#cartBtn").click(function() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

// Contact Form

$("#contactForm").submit(function(event) {

    event.preventDefault();
    alert("Thank you for contacting GlowCart!");

    this.reset();

});

// Initial Cart Display

updateCart();
