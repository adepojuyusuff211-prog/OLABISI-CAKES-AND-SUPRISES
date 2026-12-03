
// =====================================
// OLABISI CAKES & SURPRISE
// SHOPPING CART AND WHATSAPP CHECKOUT
// =====================================

let cart = [];

const whatsappNumber = "2349078560692";

function formatPrice(price) {
    return "₦" + Number(price).toLocaleString("en-NG");
}

// ADD PRODUCT TO CART
function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price) || 0,
            quantity: 1
        });
    }

    updateCart();
    showCartNotification(name);
}

// CUSTOM SHOPPING NOTIFICATION
function showCartNotification(name) {
    const oldNotice = document.getElementById("cart-notification");
    if (oldNotice) oldNotice.remove();

    const notice = document.createElement("div");
    notice.id = "cart-notification";

    notice.innerHTML = `
        <div class="cart-notice-heading">
            <span class="cart-notice-icon">🛍️</span>
            <div>
                <strong>Added to your bag!</strong>
                <small>Olabisi Cakes & Surprise</small>
            </div>
            <button class="cart-notice-close" aria-label="Close">×</button>
        </div>

        <div class="cart-notice-product">
            <strong>${name}</strong>
            <small>Your item is waiting in your shopping bag.</small>
        </div>

        <div class="cart-notice-actions">
            <button class="continue-shopping-btn">
                Continue Shopping
            </button>
            <button class="proceed-checkout-btn">
                Proceed to Checkout →
            </button>
        </div>
        <div class="cart-notice-footnote">
            Thank you for choosing Olabisi Cakes & Surprise ❤️
        </div>
    `;

    document.body.appendChild(notice);

    notice.querySelector(".cart-notice-close").onclick = () => {
        notice.remove();
    };

    notice.querySelector(".continue-shopping-btn").onclick = () => {
        notice.remove();
    };

    notice.querySelector(".proceed-checkout-btn").onclick = () => {
        notice.remove();
        showCheckout();
    };
}

// UPDATE SHOPPING CART
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;
    let unknownPrice = false;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        if (item.price === 0) unknownPrice = true;

        const row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>${item.price ? formatPrice(item.price) : "Price to be confirmed"}</p>
            </div>
            <div class="cart-controls">
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">×</button>
            </div>
        `;

        cartItems.appendChild(row);
    });

    cartTotal.textContent = unknownPrice
        ? formatPrice(total) + " + price to be confirmed"
        : formatPrice(total);

    if (cartCount) cartCount.textContent = count;
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {
    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE PRODUCT
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// OPEN CHECKOUT
function showCheckout() {
    const checkout = document.getElementById("checkout");

    if (checkout) {
        checkout.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    } else {
        alert("Please contact us on WhatsApp to complete your order.");
    }
}

// WHATSAPP ORDER SUBMISSION
const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Please add a product to your shopping bag first.");
            return;
        }

        const name = document.getElementById("customer-name")?.value || "";
        const phone = document.getElementById("customer-phone")?.value || "";
        const method = document.getElementById("order-method")?.value || "";
        const address = document.getElementById("customer-address")?.value || "";
        const size = document.getElementById("customer-size")?.value || "";
        const flavour = document.getElementById("customer-flavour")?.value || "";
        const budget = document.getElementById("customer-budget")?.value || "";
        const notes = document.getElementById("customer-notes")?.value || "";

        let message = "Hello Olabisi Cakes & Surprise! ❤️\n\n";
        message += "I would like to place an order.\n\n";
        message += "CUSTOMER DETAILS\n";
        message += "Name: " + name + "\n";
        message += "Phone: " + phone + "\n";
        message += "Order method: " + method + "\n";
        message += "Address: " + address + "\n\n";

        message += "ORDER DETAILS\n";

        cart.forEach(item => {
            message += item.name + " x " + item.quantity;
            message += " - ";
            message += item.price
                ? formatPrice(item.price * item.quantity)
                : "Price to be confirmed";
            message += "\n";
        });

        message += "\nSize: " + size;
        message += "\nFlavour: " + flavour;
        message += "\nBudget: " + budget;
        message += "\nAdditional notes: " + notes;
        message += "\n\nPlease confirm my order. Thank you!";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
}

// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
    ".product-card, .category, .hero-content"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

// REGISTER OFFLINE APP
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => console.log("Olabisi app is ready."))
            .catch(error => console.error("Service worker error:", error));
    });
}

// LOAD PRODUCTS FROM SUPABASE ON THE CUSTOMER WEBSITE
async function loadLiveProducts() {
    const grid = document.getElementById("live-product-grid");

    if (!grid || !window.supabaseClient) return;

    grid.innerHTML = "<p>Loading our latest products...</p>";

    const { data, error } = await window.supabaseClient
        .from("products")
        .select("*")
        .eq("active", true)
        .order("sort_order", { ascending: true });

    if (error) {
        console.error("Could not load products:", error.message);
        grid.innerHTML = "<p>Our latest products could not load. Please try again later.</p>";
        return;
    }

    if (!data || data.length === 0) {
        grid.innerHTML = "<p>New products will appear here soon. ❤️</p>";
        return;
    }

    grid.innerHTML = data.map(product => `
        <article class="product-card">
            ${product.image_url ? `
                <img src="${product.image_url}" alt="${product.name}">
            ` : ""}
            <div class="product-info">
                <h3>${product.name}</h3>
                ${product.flavor ? `<p>Flavor: ${product.flavor}</p>` : ""}
                <p>${product.description || ""}</p>
                <strong>₦${Number(product.price).toLocaleString("en-NG")}</strong>
                <button onclick="addToCart('${String(product.name).replace(/'/g, "\\'")}', ${Number(product.price)})">
                    Add to Cart
                </button>
            </div>
        </article>
    `).join("");
}

document.addEventListener("DOMContentLoaded", loadLiveProducts);
