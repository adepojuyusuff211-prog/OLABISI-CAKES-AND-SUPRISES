    
// ========================================
// OLABISI CAKES & SURPRISE
// Shopping Cart, WhatsApp Checkout & Live Products
// ========================================

let cart = [];

const whatsappNumber = "2349078560692";

// FORMAT PRICE
function formatPrice(price) {
    return "₦" + Number(price).toLocaleString("en-NG");
}

// ESCAPE TEXT FOR HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// ADD PRODUCT TO CART
function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    updateCart();

    showBagPopup(name);
}

// UPDATE SHOPPING CART
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cartCount) {
        cartCount.textContent = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );
    }

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
        } else {
            cartItems.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <span>
                        ${escapeHTML(item.name)}
                        × ${item.quantity}
                    </span>

                    <strong>${formatPrice(item.price * item.quantity)}</strong>

                    <button type="button" onclick="removeFromCart(${index})">
                        Remove
                    </button>
                </div>
            `).join("");
        }
    }

    const totalElement =
        document.getElementById("cart-total") ||
        document.getElementById("total-price");

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }
}

// REMOVE PRODUCT FROM CART
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// WHATSAPP CHECKOUT
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Please add a product to your cart first.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    let message = "Hello Olabisi Cakes & Surprise! ❤️\n\n";
    message += "I would like to place an order:\n\n";

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} - `;
        message += `${formatPrice(item.price * item.quantity)}\n`;
    });

    message += `\nTotal: ${formatPrice(total)}\n\n`;
    message += "Please let me know how to proceed with my order.";

    const url =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank");
}

// LOAD PRODUCTS FROM SUPABASE
async function loadLiveProducts() {
    const grid = document.getElementById("live-product-grid");

    if (!grid) return;

    if (!window.supabaseClient) {
        grid.innerHTML = "<p>Products are temporarily unavailable. Please try again later.</p>";
        return;
    }

    grid.innerHTML = "<p>Loading our latest products...</p>";

    try {
        const { data, error } = await window.supabaseClient
            .from("products")
            .select("id, name, category, flavor, description, price, image_url")
            .eq("active", true)
            .order("created_at", { ascending: false });

        if (error) throw error;

        if (!data || data.length === 0) {
            grid.innerHTML = "<p>New creations will appear here soon. ❤️</p>";
            return;
        }

        grid.innerHTML = data.map(product => {
            const name = escapeHTML(product.name);
            const flavor = escapeHTML(product.flavor);
            const description = escapeHTML(product.description);
            const image = escapeHTML(product.image_url);
            const price = Number(product.price) || 0;

            return `
                <article class="product-card">
                    ${
                        image
                        ? `<img src="${image}" alt="${name}" loading="lazy">`
                        : ""
                    }

                    <div class="product-info">
                        <h3>${name}</h3>

                        ${
                            flavor
                            ? `<p><strong>Flavor:</strong> ${flavor}</p>`
                            : ""
                        }

                        <p>${description}</p>

                        <strong>${formatPrice(price)}</strong>

                        <button
                            type="button"
                            class="live-add-to-cart"
                            data-name="${name}"
                            data-price="${price}">
                            Add to Cart
                        </button>
                    </div>
                </article>
            `;
        }).join("");

        grid.querySelectorAll(".live-add-to-cart").forEach(button => {
            button.addEventListener("click", () => {
                addToCart(
                    button.dataset.name,
                    Number(button.dataset.price)
                );
            });
        });

    } catch (error) {
        console.error("Could not load products:", error);
        grid.innerHTML = "<p>We couldn't load our latest products. Please try again later.</p>";
    }
}

// START WEBSITE
document.addEventListener("DOMContentLoaded", () => {
    updateCart();
    loadLiveProducts();
});
function showBagPopup(productName) {
    const oldPopup = document.getElementById("bag-popup");
    if (oldPopup) oldPopup.remove();

    const popup = document.createElement("div");
    popup.id = "bag-popup";

    popup.innerHTML = `
        <div style="
            position:fixed;
            inset:0;
            background:rgba(0,0,0,0.35);
            display:flex;
            align-items:center;
            justify-content:center;
            z-index:99999;
            padding:20px;
        ">
            <div style="
                background:#fffafd;
                border:1px solid #f1d5e5;
                border-radius:28px;
                padding:32px 24px;
                width:100%;
                max-width:480px;
                text-align:center;
                box-shadow:0 15px 45px rgba(0,0,0,0.15);
            ">
                <h2 style="color:#ad4b83;">🛍️ Added to your bag!</h2>
                <p style="color:#8d7885;">Olabisi Cakes & Surprise</p>
                <hr style="border:0;border-top:1px solid #f1d5e5;margin:24px 0;">
                <h3>${escapePopupText(productName)}</h3>
                <p>Your item is waiting in your shopping bag.</p>

                <button onclick="document.getElementById('bag-popup').remove()"
                    style="width:100%;padding:16px;margin-top:18px;border:1px solid #f1d5e5;border-radius:30px;background:#fbeaf2;color:#a4437b;font-size:16px;">
                    Continue Shopping
                </button>

                <button onclick="document.getElementById('bag-popup').remove(); document.getElementById('cart').scrollIntoView({behavior:'smooth'});"
                    style="width:100%;padding:16px;margin-top:14px;border:0;border-radius:30px;background:#eee;color:#3985e8;font-size:16px;">
                    Proceed to Checkout →
                </button>

                <p style="color:#9b8792;margin-top:24px;">
                    Thank you for choosing Olabisi Cakes & Surprise ❤️
                </p>
            </div>
        </div>
    `;

    document.body.appendChild(popup);
}

function escapePopupText(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
