
/* ============================================
   FOODEXPRESS
   MAIN JAVASCRIPT FILE
   ============================================ */

/* ============================================
   1. CONFIGURATION AND DATA
   ============================================ */

const CONFIG = {
    deliveryFee: 1.50,
    freeDeliveryMinimum: 25,
    currency: "€",
    couponCode: "FOOD10",
    couponDiscount: 0.10
};

const defaultProducts = [
    {
        id: 1,
        name: "Classic Burger",
        category: "burger",
        price: 5.50,
        description: "Burger me mish viçi, djathë, sallatë dhe salcë speciale.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        popular: true
    },
    {
        id: 2,
        name: "Cheese Burger",
        category: "burger",
        price: 6.00,
        description: "Burger me djathë të shkrirë dhe përbërës të freskët.",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800",
        popular: true
    },
    {
        id: 3,
        name: "Pizza Margherita",
        category: "pizza",
        price: 7.00,
        description: "Pizza klasike me mozzarella, domate dhe borzilok.",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800",
        popular: true
    },
    {
        id: 4,
        name: "Pizza Pepperoni",
        category: "pizza",
        price: 8.50,
        description: "Pizza me pepperoni dhe mozzarella.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800",
        popular: true
    },
    {
        id: 5,
        name: "Chicken Sandwich",
        category: "sandwich",
        price: 4.50,
        description: "Sandwich me mish pule dhe perime të freskëta.",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800",
        popular: false
    },
    {
        id: 6,
        name: "French Fries",
        category: "snacks",
        price: 2.50,
        description: "Patate të skuqura krokante.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800",
        popular: true
    },
    {
        id: 7,
        name: "Chicken Wings",
        category: "snacks",
        price: 5.00,
        description: "Krahë pule me salcë speciale.",
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800",
        popular: false
    },
    {
        id: 8,
        name: "Fresh Salad",
        category: "salad",
        price: 4.00,
        description: "Sallatë e freskët me perime sezonale.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
        popular: false
    },
    {
        id: 9,
        name: "Chocolate Cake",
        category: "dessert",
        price: 3.50,
        description: "Ëmbëlsirë me çokollatë.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
        popular: false
    },
    {
        id: 10,
        name: "Cheesecake",
        category: "dessert",
        price: 4.00,
        description: "Cheesecake me krem dhe fruta.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
        popular: false
    },
    {
        id: 11,
        name: "Fresh Orange Juice",
        category: "drinks",
        price: 2.00,
        description: "Lëng portokalli i freskët.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800",
        popular: false
    },
    {
        id: 12,
        name: "Lemonade",
        category: "drinks",
        price: 1.80,
        description: "Limonadë freskuese.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=800",
        popular: false
    }
];

/* ============================================
   2. APPLICATION STATE
   ============================================ */

function loadStorage(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Storage error:", error);
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Could not save data:", error);
        showToast("Të dhënat nuk mund të ruhen.");
    }
}

let products = loadStorage("foodexpress_products", defaultProducts);
let cart = loadStorage("foodexpress_cart", []);
let favorites = loadStorage("foodexpress_favorites", []);
let orders = loadStorage("foodexpress_orders", []);
let reviews = loadStorage("foodexpress_reviews", []);

let activeCategory = "all";
let searchTerm = "";
let sortMethod = "default";
let discount = 0;

/* ============================================
   3. DOM ELEMENTS
   ============================================ */

const getElement = (id) => document.getElementById(id);

const elements = {
    menuToggle: getElement("menuToggle"),
    navbar: getElement("navbar"),
    cartButton: getElement("cartButton"),
    cartCount: getElement("cartCount"),

    searchForm: getElement("searchForm"),
    searchInput: getElement("searchInput"),

    sortSelect: getElement("sortSelect"),
    productsGrid: getElement("productsGrid"),
    noProducts: getElement("noProducts"),

    cartOverlay: getElement("cartOverlay"),
    cartSidebar: getElement("cartSidebar"),
    closeCart: getElement("closeCart"),
    cartItems: getElement("cartItems"),

    cartSubtotal: getElement("cartSubtotal"),
    deliveryFee: getElement("deliveryFee"),
    discountAmount: getElement("discountAmount"),
    cartTotal: getElement("cartTotal"),

    checkoutButton: getElement("checkoutButton"),
    checkoutModal: getElement("checkoutModal"),
    closeCheckout: getElement("closeCheckout"),
    checkoutForm: getElement("checkoutForm"),
    checkoutTotal: getElement("checkoutTotal"),

    currentYear: getElement("currentYear"),
    backToTop: getElement("backToTop"),
    toast: getElement("toast"),

    couponInput: getElement("couponInput"),
    applyCoupon: getElement("applyCoupon"),
    couponMessage: getElement("couponMessage"),

    trackingForm: getElement("trackingForm"),
    trackingNumber: getElement("trackingNumber"),
    trackingResult: getElement("trackingResult"),

    favoritesGrid: getElement("favoritesGrid"),
    emptyFavorites: getElement("emptyFavorites"),
    orderHistoryList: getElement("orderHistoryList"),

    reviewForm: getElement("reviewForm"),
    reviewName: getElement("reviewName"),
    reviewRating: getElement("reviewRating"),
    reviewMessage: getElement("reviewMessage"),
    reviewList: getElement("reviewList"),

    contactForm: getElement("contactForm"),
    newsletterForm: getElement("newsletterForm"),

    adminProducts: getElement("adminProducts"),
    adminOrders: getElement("adminOrders"),
    adminFavorites: getElement("adminFavorites"),
    adminProductForm: getElement("adminProductForm")
};

/* ============================================
   4. HELPER FUNCTIONS
   ============================================ */

function formatPrice(price) {
    return Number(price).toFixed(2) + " " + CONFIG.currency;
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function showToast(message) {
    if (!elements.toast) return;

    elements.toast.textContent = message;
    elements.toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        elements.toast.classList.remove("show");
    }, 3000);
}

function createId() {
    return "FE-" + Date.now().toString().slice(-8);
}

/* ============================================
   5. PRODUCT DISPLAY
   ============================================ */

function renderProducts() {
    if (!elements.productsGrid) return;

    let filteredProducts = [...products];

    if (activeCategory !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === activeCategory
        );
    }

    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => {
            const text = (
                product.name + " " +
                product.description + " " +
                product.category
            ).toLowerCase();

            return text.includes(searchTerm);
        });
    }

    if (sortMethod === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortMethod === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (sortMethod === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    elements.productsGrid.innerHTML = filteredProducts.map(product => `
        <article class="product-card">

            <div class="product-image">
                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/600x400?text=FoodExpress'"
                >
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3 class="product-title">
                    ${escapeHTML(product.name)}
                </h3>

                <p class="product-description">
                    ${escapeHTML(product.description)}
                </p>

                <div class="product-price">
                    ${formatPrice(product.price)}
                </div>

                <div class="product-actions">

                    <button
                        class="add-to-cart"
                        data-action="add"
                        data-id="${Number(product.id)}"
                    >
                        <i class="fas fa-shopping-cart"></i>
                        Shto në shportë
                    </button>

                    <button
                        class="favorite-button ${favorites.includes(product.id) ? "active" : ""}"
                        data-action="favorite"
                        data-id="${Number(product.id)}"
                        aria-label="Shto te të preferuarat"
                    >
                        <i class="fas fa-heart"></i>
                    </button>

                </div>
            </div>
        </article>
    `).join("");

    if (elements.noProducts) {
        elements.noProducts.classList.toggle(
            "hidden",
            filteredProducts.length > 0
        );
    }
}

/* ============================================
   6. CATEGORY FILTERS
   ============================================ */

function setupCategories() {
    document.querySelectorAll("[data-category]").forEach(button => {

        button.addEventListener("click", () => {

            activeCategory = button.dataset.category;

            document.querySelectorAll("[data-category]").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            renderProducts();
        });
    });

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".filter-btn").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            if (button.dataset.category) {
                activeCategory = button.dataset.category;
                renderProducts();
            }
        });
    });
}

/* ============================================
   7. SEARCH
   ============================================ */

function setupSearch() {
    if (elements.searchForm) {
        elements.searchForm.addEventListener("submit", event => {
            event.preventDefault();

            searchTerm = elements.searchInput.value
                .trim()
                .toLowerCase();

            renderProducts();

            document.getElementById("menu")?.scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    if (elements.searchInput) {
        elements.searchInput.addEventListener("input", () => {
            searchTerm = elements.searchInput.value
                .trim()
                .toLowerCase();

            renderProducts();
        });
    }
}

/* ============================================
   8. SORT PRODUCTS
   ============================================ */

function setupSorting() {
    if (!elements.sortSelect) return;

    elements.sortSelect.addEventListener("change", () => {
        sortMethod = elements.sortSelect.value;
        renderProducts();
    });
}

/* ============================================
   9. ADD PRODUCTS TO CART
   ============================================ */

function addToCart(productId) {
    const product = products.find(item =>
        item.id === Number(productId)
    );

    if (!product) return;

    const existingItem = cart.find(item =>
        item.id === product.id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveStorage("foodexpress_cart", cart);

    updateCart();

    showToast(product.name + " u shtua në shportë!");
}

/* ============================================
   10. REMOVE PRODUCTS
   ============================================ */

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== Number(productId));

    saveStorage("foodexpress_cart", cart);

    updateCart();
    showToast("Produkti u largua nga shporta.");
}

function changeQuantity(productId, change) {
    const item = cart.find(product =>
        product.id === Number(productId)
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveStorage("foodexpress_cart", cart);
    updateCart();
}

/* ============================================
   11. CART CALCULATIONS
   ============================================ */

function calculateCart() {
    const subtotal = cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    const delivery = subtotal === 0 ||
        subtotal >= CONFIG.freeDeliveryMinimum
        ? 0
        : CONFIG.deliveryFee;

    const discountValue = subtotal * discount;

    const total = Math.max(
        0,
        subtotal + delivery - discountValue
    );

    return {
        subtotal,
        delivery,
        discountValue,
        total
    };
}

/* ============================================
   12. UPDATE CART DISPLAY
   ============================================ */

function updateCart() {
    const quantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    if (elements.cartCount) {
        elements.cartCount.textContent = quantity;
    }

    if (elements.cartItems) {

        if (cart.length === 0) {
            elements.cartItems.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-basket"></i>
                    <h3>Shporta është bosh</h3>
                    <p>Shto ushqimet që dëshiron të porosisësh.</p>
                </div>
            `;
        } else {

            elements.cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">

                    <img
                        src="${escapeHTML(item.image)}"
                        alt="${escapeHTML(item.name)}"
                    >

                    <div>
                        <h4>${escapeHTML(item.name)}</h4>
                        <p>${formatPrice(item.price * item.quantity)}</p>

                        <div class="quantity-controls">
                            <button
                                data-action="decrease"
                                data-id="${Number(item.id)}"
                                aria-label="Zvogëlo sasinë"
                            >−</button>

                            <span>${item.quantity}</span>

                            <button
                                data-action="increase"
                                data-id="${Number(item.id)}"
                                aria-label="Rrit sasinë"
                            >+</button>
                        </div>
                    </div>

                    <button
                        data-action="remove"
                        data-id="${Number(item.id)}"
                        aria-label="Largo produktin"
                    >
                        <i class="fas fa-trash"></i>
                    </button>

                </div>
            `).join("");
        }
    }

    const totals = calculateCart();

    if (elements.cartSubtotal) {
        elements.cartSubtotal.textContent =
            formatPrice(totals.subtotal);
    }

    if (elements.deliveryFee) {
        elements.deliveryFee.textContent =
            formatPrice(totals.delivery);
    }

    if (elements.discountAmount) {
        elements.discountAmount.textContent =
            "-" + formatPrice(totals.discountValue);
    }

    if (elements.cartTotal) {
        elements.cartTotal.textContent =
            formatPrice(totals.total);
    }

    if (elements.checkoutTotal) {
        elements.checkoutTotal.textContent =
            formatPrice(totals.total);
    }

    if (elements.checkoutButton) {
        elements.checkoutButton.disabled = cart.length === 0;
        elements.checkoutButton.style.opacity =
            cart.length === 0 ? "0.5" : "1";
    }

    updateAdminPanel();
}

/* ============================================
   13. CART EVENTS
   ============================================ */

function setupCart() {

    elements.productsGrid?.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);

        if (button.dataset.action === "add") {
            addToCart(id);
        }

        if (button.dataset.action === "favorite") {
            toggleFavorite(id);
        }
    });

    elements.cartItems?.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);

        switch (button.dataset.action) {
            case "increase":
                changeQuantity(id, 1);
                break;

            case "decrease":
                changeQuantity(id, -1);
                break;

            case "remove":
                removeFromCart(id);
                break;
        }
    });

    elements.cartButton?.addEventListener("click", openCart);

    elements.closeCart?.addEventListener("click", closeCart);

    elements.cartOverlay?.addEventListener("click", event => {
        if (event.target === elements.cartOverlay) {
            closeCart();
        }
    });
}

function openCart() {
    elements.cartOverlay?.classList.add("active");
}

function closeCart() {
    elements.cartOverlay?.classList.remove("active");
}

/* ============================================
   14. COUPON SYSTEM
   ============================================ */

function setupCoupon() {

    elements.applyCoupon?.addEventListener("click", () => {

        const enteredCode = elements.couponInput?.value
            .trim()
            .toUpperCase();

        if (enteredCode === CONFIG.couponCode) {

            if (cart.length === 0) {
                showCouponMessage(
                    "Së pari shtoni produkte në shportë.",
                    false
                );
                return;
            }

            discount = CONFIG.couponDiscount;

            showCouponMessage(
                "Kuponi u aplikua me sukses!",
                true
            );

            updateCart();

        } else {

            discount = 0;

            showCouponMessage(
                "Kodi i kuponit nuk është i saktë.",
                false
            );

            updateCart();
        }
    });
}

function showCouponMessage(message, success) {
    if (!elements.couponMessage) return;

    elements.couponMessage.textContent = message;

    elements.couponMessage.style.color =
        success ? "#22a06b" : "#e5484d";
}

/* ============================================
   15. CHECKOUT
   ============================================ */

function setupCheckout() {

    elements.checkoutButton?.addEventListener("click", () => {

        if (cart.length === 0) {
            showToast("Shporta juaj është bosh.");
            return;
        }

        closeCart();

        elements.checkoutModal?.classList.add("active");

        updateCart();
    });

    elements.closeCheckout?.addEventListener("click", () => {
        elements.checkoutModal?.classList.remove("active");
    });

    elements.checkoutModal?.addEventListener("click", event => {

        if (event.target === elements.checkoutModal) {
            elements.checkoutModal.classList.remove("active");
        }
    });

    elements.checkoutForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (cart.length === 0) return;

        const name = getElement("customerName")?.value.trim();
        const phone = getElement("customerPhone")?.value.trim();
        const address = getElement("customerAddress")?.value.trim();
        const payment = getElement("paymentMethod")?.value;
        const notes = getElement("orderNotes")?.value.trim();

        if (!name || !phone || !address || !payment) {
            showToast("Ju lutem plotësoni fushat e nevojshme.");
            return;
        }

        const totals = calculateCart();

        const order = {
            id: createId(),
            customer: name,
            phone,
            address,
            payment,
            notes,
            items: [...cart],
            subtotal: totals.subtotal,
            delivery: totals.delivery,
            discount: totals.discountValue,
            total: totals.total,
            status: "Në përpunim",
            date: new Date().toLocaleString("sq-XK")
        };

        orders.unshift(order);

        saveStorage("foodexpress_orders", orders);

        cart = [];
        discount = 0;

        saveStorage("foodexpress_cart", cart);

        elements.checkoutForm.reset();

        elements.checkoutModal?.classList.remove("active");

        updateCart();
        renderOrderHistory();

        showToast(
            "Porosia u regjistrua! Numri: " + order.id
        );

        alert(
            "Faleminderit për porosinë!\n\n" +
            "Numri i porosisë: " + order.id +
            "\nGjithsej: " + formatPrice(order.total)
        );
    });
}

/* ============================================
   16. FAVORITES
   ============================================ */

function toggleFavorite(productId) {

    productId = Number(productId);

    if (favorites.includes(productId)) {

        favorites = favorites.filter(id => id !== productId);

        showToast("Produkti u largua nga të preferuarat.");

    } else {

        favorites.push(productId);

        showToast("Produkti u shtua te të preferuarat.");
    }

    saveStorage("foodexpress_favorites", favorites);

    renderProducts();
    renderFavorites();
    updateAdminPanel();
}

function renderFavorites() {

    if (!elements.favoritesGrid) return;

    const favoriteProducts = products.filter(product =>
        favorites.includes(product.id)
    );

    if (elements.emptyFavorites) {
        elements.emptyFavorites.classList.toggle(
            "hidden",
            favoriteProducts.length > 0
        );
    }

    elements.favoritesGrid.innerHTML =
        favoriteProducts.map(product => `
            <article class="product-card">

                <div class="product-image">
                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                    >
                </div>

                <div class="product-info">

                    <h3 class="product-title">
                        ${escapeHTML(product.name)}
                    </h3>

                    <p class="product-price">
                        ${formatPrice(product.price)}
                    </p>

                    <div class="product-actions">

                        <button
                            class="add-to-cart"
                            data-favorite-action="add"
                            data-id="${Number(product.id)}"
                        >
                            Shto në shportë
                        </button>

                        <button
                            class="favorite-button active"
                            data-favorite-action="remove"
                            data-id="${Number(product.id)}"
                        >
                            <i class="fas fa-heart"></i>
                        </button>

                    </div>
                </div>
            </article>
        `).join("");
}

elements.favoritesGrid?.addEventListener("click", event => {

    const button = event.target.closest("[data-favorite-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.favoriteAction === "add") {
        addToCart(id);
    }

    if (button.dataset.favoriteAction === "remove") {
        toggleFavorite(id);
    }
});

/* ============================================
   17. ORDER HISTORY
   ============================================ */

function renderOrderHistory() {

    if (!elements.orderHistoryList) return;

    if (orders.length === 0) {

        elements.orderHistoryList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-receipt"></i>
                <h3>Nuk keni ende porosi.</h3>
                <p>Porositë tuaja do të shfaqen këtu.</p>
            </div>
        `;

        return;
    }

    elements.orderHistoryList.innerHTML = orders.map(order => `
        <article class="order-history-item">

            <div>
                <strong>${escapeHTML(order.id)}</strong>

                <p>${escapeHTML(order.date)}</p>

                <p>Statusi: ${escapeHTML(order.status)}</p>

                <p>${order.items.length} produkte</p>
            </div>

            <strong>${formatPrice(order.total)}</strong>

        </article>
    `).join("");
}

/* ============================================
   18. ORDER TRACKING
   ============================================ */

function setupTracking() {

    elements.trackingForm?.addEventListener("submit", event => {

        event.preventDefault();

        const enteredId = elements.trackingNumber?.value
            .trim()
            .toUpperCase();

        const order = orders.find(item =>
            item.id.toUpperCase() === enteredId
        );

        if (!elements.trackingResult) return;

        elements.trackingResult.classList.remove("hidden");

        if (!order) {

            elements.trackingResult.innerHTML = `
                <p>Nuk u gjet porosi me këtë numër.</p>
                <p>Kontrolloni numrin dhe provoni përsëri.</p>
            `;

            return;
        }

        elements.trackingResult.innerHTML = `
            <h3>Porosia u gjet!</h3>
            <p>Numri: ${escapeHTML(order.id)}</p>
            <p>Klienti: ${escapeHTML(order.customer)}</p>
            <p>Statusi: <strong>${escapeHTML(order.status)}</strong></p>
            <p>Gjithsej: ${formatPrice(order.total)}</p>
        `;
    });
}

/* ============================================
   19. REVIEWS
   ============================================ */

function renderReviews() {

    if (!elements.reviewList) return;

    if (reviews.length === 0) {

        elements.reviewList.innerHTML = `
            <p class="empty-state">
                Ende nuk ka vlerësime të publikuara.
            </p>
        `;

        return;
    }

    elements.reviewList.innerHTML = reviews.map(review => `
        <article class="review-card">

            <div class="review-stars">
                ${"★".repeat(review.rating)}
                ${"☆".repeat(5 - review.rating)}
            </div>

            <p>${escapeHTML(review.message)}</p>

            <div class="review-user">
                <div class="review-avatar">
                    <i class="fas fa-user"></i>
                </div>

                <strong>${escapeHTML(review.name)}</strong>
            </div>

        </article>
    `).join("");
}

function setupReviews() {

    elements.reviewForm?.addEventListener("submit", event => {

        event.preventDefault();

        const name = elements.reviewName?.value.trim();
        const rating = Number(elements.reviewRating?.value);
        const message = elements.reviewMessage?.value.trim();

        if (!name || !message || rating < 1 || rating > 5) {
            showToast("Plotësoni të gjitha fushat e vlerësimit.");
            return;
        }

        reviews.unshift({
            name,
            rating,
            message,
            date: new Date().toISOString()
        });

        saveStorage("foodexpress_reviews", reviews);

        elements.reviewForm.reset();

        renderReviews();

        showToast("Faleminderit për vlerësimin tuaj!");
    });
}

/* ============================================
   20. CONTACT FORM
   ============================================ */

function setupContactForm() {

    elements.contactForm?.addEventListener("submit", event => {

        event.preventDefault();

        const name = getElement("contactName")?.value.trim();
        const email = getElement("contactEmail")?.value.trim();
        const subject = getElement("contactSubject")?.value.trim();
        const message = getElement("contactMessage")?.value.trim();

        if (!name || !email || !subject || !message) {
            showToast("Ju lutem plotësoni të gjitha fushat.");
            return;
        }

        showToast(
            "Faleminderit! Formulari demonstrues u plotësua."
        );

        elements.contactForm.reset();
    });
}

/* ============================================
   21. NEWSLETTER
   ============================================ */

function setupNewsletter() {

    elements.newsletterForm?.addEventListener("submit", event => {

        event.preventDefault();

        const email = getElement("newsletterEmail")?.value.trim();

        if (!email) {
            showToast("Shkruani adresën tuaj elektronike.");
            return;
        }

        const subscribers = loadStorage(
            "foodexpress_subscribers",
            []
        );

        if (subscribers.includes(email)) {
            showToast("Kjo adresë është regjistruar më parë.");
            return;
        }

        subscribers.push(email);

        saveStorage("foodexpress_subscribers", subscribers);

        elements.newsletterForm.reset();

        showToast("U regjistruat me sukses!");
    });
}

/* ============================================
   22. ADMIN PANEL
   ============================================ */

function updateAdminPanel() {

    if (elements.adminProducts) {
        elements.adminProducts.textContent = products.length;
    }

    if (elements.adminOrders) {
        elements.adminOrders.textContent = orders.length;
    }

    if (elements.adminFavorites) {
        elements.adminFavorites.textContent = favorites.length;
    }
}

function setupAdminPanel() {

    elements.adminProductForm?.addEventListener("submit", event => {

        event.preventDefault();

        const name = getElement("adminProductName")?.value.trim();
        const price = Number(getElement("adminProductPrice")?.value);
        const category = getElement("adminProductCategory")?.value;
        const image = getElement("adminProductImage")?.value.trim();

        if (!name || !category || !Number.isFinite(price) || price <= 0) {
            showToast("Plotësoni të dhënat e produktit.");
            return;
        }

        const newProduct = {
            id: Date.now(),
            name,
            price,
            category,
            image: image || "https://placehold.co/600x400?text=FoodExpress",
            description: "Produkt i shtuar nga administratori.",
            popular: false
        };

        products.push(newProduct);

        saveStorage("foodexpress_products", products);

        elements.adminProductForm.reset();

        renderProducts();
        updateAdminPanel();

        showToast("Produkti u shtua me sukses!");
    });
}

/* ============================================
   23. MOBILE NAVIGATION
   ============================================ */

function setupNavigation() {

    elements.menuToggle?.addEventListener("click", () => {
        elements.navbar?.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {
            elements.navbar?.classList.remove("active");
        });
    });
}

/* ============================================
   24. BACK TO TOP
   ============================================ */

function setupBackToTop() {

    if (!elements.backToTop) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            elements.backToTop.classList.add("show");
        } else {
            elements.backToTop.classList.remove("show");
        }
    });

    elements.backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* ============================================
   25. CURRENT YEAR
   ============================================ */

function setupCurrentYear() {

    if (elements.currentYear) {
        elements.currentYear.textContent =
            new Date().getFullYear();
    }
}

/* ============================================
   26. KEYBOARD SUPPORT
   ============================================ */

function setupKeyboard() {

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeCart();

            elements.checkoutModal?.classList.remove("active");

            elements.navbar?.classList.remove("active");
        }
    });
}

/* ============================================
   27. INITIALIZE APPLICATION
   ============================================ */

function initializeFoodExpress() {

    console.log("FoodExpress application started.");

    setupCategories();
    setupSearch();
    setupSorting();

    setupCart();
    setupCoupon();
    setupCheckout();

    setupTracking();

    setupReviews();
    setupContactForm();
    setupNewsletter();

    setupAdminPanel();

    setupNavigation();
    setupBackToTop();
    setupCurrentYear();
    setupKeyboard();

    renderProducts();
    renderFavorites();
    renderOrderHistory();
    renderReviews();

    updateCart();
    updateAdminPanel();

    console.log("FoodExpress is ready!");
}

/* ============================================
   28. START APPLICATION
   ============================================ */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeFoodExpress
    );

} else {

    initializeFoodExpress();

}