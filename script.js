/* =========================================================
   VELOURA ARTISAN PATISSERIE
   COMPLETE JAVASCRIPT
========================================================= */


/* =========================================================
   CAKE DATA
========================================================= */

const cakes = [

    {
        id: 1,
        name: "Veloura Signature",
        category: "premium",
        tag: "Signature",
        price: 8500,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=90",
        description: "Rich chocolate sponge, silky ganache and elegant handcrafted gold details."
    },

    {
        id: 2,
        name: "Midnight Chocolate",
        category: "chocolate",
        tag: "Best Seller",
        price: 7200,
        image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1000&q=90",
        description: "Deep chocolate layers with smooth ganache and premium cocoa."
    },

    {
        id: 3,
        name: "Strawberry Dream",
        category: "fruit",
        tag: "Fresh",
        price: 6800,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=90",
        description: "Soft vanilla sponge layered with fresh strawberries and cream."
    },

    {
        id: 4,
        name: "Rose Velvet",
        category: "premium",
        tag: "Luxury",
        price: 9200,
        image: "https://images.unsplash.com/photo-1586788224331-947f68671cf1?auto=format&fit=crop&w=1000&q=90",
        description: "Elegant velvet cake finished with delicate rose-inspired decoration."
    },

    {
        id: 5,
        name: "Birthday Bliss",
        category: "birthday",
        tag: "Birthday",
        price: 5900,
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=90",
        description: "A fun celebration cake made specially for unforgettable birthdays."
    },

    {
        id: 6,
        name: "Golden Celebration",
        category: "premium",
        tag: "Premium",
        price: 10500,
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1000&q=90",
        description: "A luxurious celebration cake finished with beautiful golden accents."
    },

    {
        id: 7,
        name: "Berry Garden",
        category: "fruit",
        tag: "Fresh",
        price: 7600,
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=90",
        description: "Fresh berries, vanilla cream and soft handcrafted sponge."
    },

    {
        id: 8,
        name: "Dark Forest",
        category: "chocolate",
        tag: "Chocolate",
        price: 7900,
        image: "https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=1000&q=90",
        description: "Deep chocolate sponge with smooth cream and dark chocolate curls."
    },

    {
        id: 9,
        name: "Royal Wedding",
        category: "wedding",
        tag: "Wedding",
        price: 18500,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90",
        description: "An elegant wedding cake designed for sophisticated celebrations."
    },

    {
        id: 10,
        name: "Vanilla Pearl",
        category: "wedding",
        tag: "Elegant",
        price: 14500,
        image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1000&q=90",
        description: "Classic vanilla cake with pearl-inspired handcrafted decoration."
    },

    {
        id: 11,
        name: "Choco Hazelnut",
        category: "chocolate",
        tag: "Popular",
        price: 7400,
        image: "https://images.unsplash.com/photo-1575377427642-087cf684f29d?auto=format&fit=crop&w=1000&q=90",
        description: "Creamy hazelnut and chocolate cake with a rich luxurious finish."
    },

    {
        id: 12,
        name: "Pink Celebration",
        category: "birthday",
        tag: "Birthday",
        price: 6200,
        image: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=1000&q=90",
        description: "A beautiful pink celebration cake perfect for special moments."
    },

    {
        id: 13,
        name: "Caramel Dream",
        category: "premium",
        tag: "New",
        price: 8300,
        image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1000&q=90",
        description: "Creamy caramel layers with soft sponge and roasted nuts."
    },

    {
        id: 14,
        name: "Classic Red Velvet",
        category: "birthday",
        tag: "Classic",
        price: 6500,
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=1000&q=90",
        description: "Classic red velvet sponge with smooth cream cheese frosting."
    },

    {
        id: 15,
        name: "Mango Paradise",
        category: "fruit",
        tag: "Seasonal",
        price: 7000,
        image: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=1000&q=90",
        description: "Fresh mango, vanilla cream and tropical sweetness in every bite."
    },

    {
        id: 16,
        name: "Royal Gold",
        category: "premium",
        tag: "Luxury",
        price: 12500,
        image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=1000&q=90",
        description: "A premium celebration cake with luxurious handcrafted details."
    }

];


/* =========================================================
   GLOBAL VARIABLES
========================================================= */

let cart = [];

let currentCategory = "all";

let toastTimer;


/* =========================================================
   GET HTML ELEMENTS
========================================================= */

const cakeGrid = document.getElementById("cakeGrid");

const cartElement = document.getElementById("cart");

const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const cartTotal = document.getElementById("cartTotal");

const toast = document.getElementById("toast");

const modal = document.getElementById("productModal");

const modalImage = document.getElementById("modalImage");

const modalName = document.getElementById("modalName");

const modalTag = document.getElementById("modalTag");

const modalPrice = document.getElementById("modalPrice");

const modalDescription =
    document.getElementById("modalDescription");

const modalAdd =
    document.getElementById("modalAdd");

const contactForm =
    document.getElementById("contactForm");

const messageInput =
    document.getElementById("message");

const counter =
    document.getElementById("counter");


/* =========================================================
   FORMAT MONEY
========================================================= */

function money(value) {

    return Number(value).toLocaleString("en-LK");

}


/* =========================================================
   RENDER CAKES
========================================================= */

function renderCakes() {

    if (!cakeGrid) return;

    let filteredCakes = cakes;


    /* FILTER */

    if (currentCategory !== "all") {

        filteredCakes = cakes.filter(
            cake =>
                cake.category === currentCategory
        );

    }


    /* CLEAR OLD CONTENT */

    cakeGrid.innerHTML = "";


    /* NO RESULTS */

    if (filteredCakes.length === 0) {

        cakeGrid.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:60px;
                color:#a69791;
            ">
                No cakes found.
            </div>
        `;

        return;

    }


    /* CREATE CARDS */

    filteredCakes.forEach(
        (cake, index) => {

            const card =
                document.createElement("article");

            card.className = "cake-card";

            card.style.animationDelay =
                `${index * 0.05}s`;


            card.innerHTML = `

                <div class="cake-image">

                    <img
                        src="${cake.image}"
                        alt="${cake.name}"
                        loading="lazy"
                        onerror="this.src='https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=90'"
                    >

                    <span class="cake-tag">
                        ${cake.tag}
                    </span>

                    <button
                        class="wish"
                        onclick="wishlist(event,this)"
                        aria-label="Add to wishlist"
                    >
                        ♡
                    </button>

                </div>


                <div class="cake-info">

                    <h3>
                        ${cake.name}
                    </h3>

                    <p>
                        ${cake.description}
                    </p>


                    <div class="cake-bottom">

                        <span class="price">
                            Rs. ${money(cake.price)}
                        </span>


                        <button
                            class="add"
                            onclick="addToCart(${cake.id})"
                            aria-label="Add ${cake.name} to cart"
                        >
                            +
                        </button>

                    </div>

                </div>

            `;


            /* OPEN PRODUCT */

            card.addEventListener(
                "click",
                function (event) {

                    if (
                        event.target.closest(".wish") ||
                        event.target.closest(".add")
                    ) {

                        return;

                    }

                    openProduct(cake.id);

                }
            );


            cakeGrid.appendChild(card);

        }
    );

}


/* =========================================================
   FILTER CAKES
========================================================= */

function filterCakes(category, button) {

    currentCategory = category;


    document
        .querySelectorAll(".filter")
        .forEach(
            filter =>
                filter.classList.remove("active")
        );


    if (button) {

        button.classList.add("active");

    }


    renderCakes();

}


/* =========================================================
   WISHLIST
========================================================= */

function wishlist(event, button) {

    event.stopPropagation();


    button.classList.toggle("liked");


    if (button.classList.contains("liked")) {

        button.innerHTML = "♥";

        showToast(
            "Added to wishlist ♡"
        );

    }

    else {

        button.innerHTML = "♡";

        showToast(
            "Removed from wishlist"
        );

    }

}


/* =========================================================
   ADD TO CART
========================================================= */

function addToCart(id) {

    const cake =
        cakes.find(
            item => item.id === id
        );


    if (!cake) return;


    const existing =
        cart.find(
            item => item.id === id
        );


    if (existing) {

        existing.qty += 1;

    }

    else {

        cart.push({

            id: cake.id,

            name: cake.name,

            price: cake.price,

            image: cake.image,

            qty: 1

        });

    }


    updateCart();


    showToast(
        `${cake.name} added to cart ✦`
    );

}


/* =========================================================
   UPDATE CART
========================================================= */

function updateCart() {

    if (!cartItems) return;


    /* EMPTY CART */

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty">

                <div>

                    <div style="
                        font-size:45px;
                        margin-bottom:15px;
                    ">
                        🍰
                    </div>

                    <div>
                        Your cart is empty.
                    </div>

                    <div style="
                        margin-top:7px;
                        font-size:9px;
                        color:#71635f;
                    ">
                        Add your favourite cake.
                    </div>

                </div>

            </div>

        `;

    }

    else {

        cartItems.innerHTML = "";


        cart.forEach(item => {

            const row =
                document.createElement("div");

            row.className = "cart-item";


            row.innerHTML = `

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.src='https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80'"
                >


                <div>

                    <h4>
                        ${item.name}
                    </h4>

                    <small>
                        Rs. ${money(item.price)}
                    </small>


                    <div class="qty">

                        <button
                            onclick="changeQty(${item.id},-1)"
                        >
                            −
                        </button>


                        <span>
                            ${item.qty}
                        </span>


                        <button
                            onclick="changeQty(${item.id},1)"
                        >
                            +
                        </button>

                    </div>

                </div>


                <button
                    class="remove"
                    onclick="removeCart(${item.id})"
                    aria-label="Remove item"
                >
                    ×
                </button>

            `;


            cartItems.appendChild(row);

        });

    }


    /* CART COUNT */

    const count =
        cart.reduce(
            (total, item) =>
                total + item.qty,
            0
        );


    /* CART TOTAL */

    const total =
        cart.reduce(
            (sum, item) =>
                sum +
                item.price *
                item.qty,
            0
        );


    cartCount.textContent =
        count;


    cartTotal.textContent =
        `Rs. ${money(total)}`;

}


/* =========================================================
   CHANGE QUANTITY
========================================================= */

function changeQty(id, amount) {

    const item =
        cart.find(
            product =>
                product.id === id
        );


    if (!item) return;


    item.qty += amount;


    if (item.qty <= 0) {

        removeCart(id);

        return;

    }


    updateCart();

}


/* =========================================================
   REMOVE FROM CART
========================================================= */

function removeCart(id) {

    const item =
        cart.find(
            product =>
                product.id === id
        );


    cart =
        cart.filter(
            product =>
                product.id !== id
        );


    updateCart();


    if (item) {

        showToast(
            `${item.name} removed`
        );

    }

}


/* =========================================================
   OPEN CART
========================================================= */

function openCart() {

    if (!cartElement || !overlay) return;


    cartElement.classList.add("open");

    overlay.classList.add("show");

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE CART
========================================================= */

function closeCart() {

    if (!cartElement || !overlay) return;


    cartElement.classList.remove("open");

    overlay.classList.remove("show");


    if (
        !modal ||
        !modal.classList.contains("show")
    ) {

        document.body.style.overflow =
            "";

    }

}


/* =========================================================
   OPEN PRODUCT MODAL
========================================================= */

function openProduct(id) {

    const cake =
        cakes.find(
            item =>
                item.id === id
        );


    if (!cake || !modal) return;


    modalImage.src =
        cake.image;


    modalImage.alt =
        cake.name;


    modalName.textContent =
        cake.name;


    modalTag.textContent =
        cake.tag;


    modalPrice.textContent =
        `Rs. ${money(cake.price)}`;


    modalDescription.textContent =
        cake.description;


    modalAdd.onclick =
        function () {

            addToCart(cake.id);

            closeProduct();

        };


    modal.classList.add("show");

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE PRODUCT MODAL
========================================================= */

function closeProduct() {

    if (!modal) return;


    modal.classList.remove("show");


    if (
        !cartElement ||
        !cartElement.classList.contains("open")
    ) {

        document.body.style.overflow =
            "";

    }

}


/* =========================================================
   CHECKOUT
========================================================= */

function checkout() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty 🍰"
        );

        return;

    }


    let message =
        "Hello Veloura! I would like to place an order.%0A%0A";


    cart.forEach(item => {

        message +=
            `• ${encodeURIComponent(item.name)} x${item.qty} - Rs. ${money(item.price * item.qty)}%0A`;

    });


    const total =
        cart.reduce(
            (sum, item) =>
                sum +
                item.price *
                item.qty,
            0
        );


    message +=
        `%0A*Total: Rs. ${money(total)}*`;


    /*
       CHANGE THIS NUMBER
       TO YOUR REAL WHATSAPP NUMBER
    */

    const whatsappNumber =
        "94771234567";


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${message}`;


    window.open(
        whatsappURL,
        "_blank"
    );

}


/* =========================================================
   TOAST MESSAGE
========================================================= */

function showToast(message) {

    if (!toast) return;


    toast.textContent =
        message;


    toast.classList.add("show");


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(
            function () {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =========================================================
   MESSAGE CHARACTER COUNTER
========================================================= */

if (messageInput && counter) {

    messageInput.addEventListener(
        "input",
        function () {

            counter.textContent =
                `${this.value.length}/500`;

        }
    );

}


/* =========================================================
   CONTACT FORM
========================================================= */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            const email =
                document
                    .getElementById("email")
                    .value
                    .trim();


            const subject =
                document
                    .getElementById("subject")
                    .value
                    .trim();


            const message =
                document
                    .getElementById("message")
                    .value
                    .trim();


            /* VALIDATION */

            if (
                !name ||
                !email ||
                !subject ||
                !message
            ) {

                showToast(
                    "Please fill all fields ✦"
                );

                return;

            }


            /* EMAIL VALIDATION */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(email)
            ) {

                showToast(
                    "Please enter a valid email"
                );

                return;

            }


            /*
               WHATSAPP MESSAGE
            */

            const whatsappMessage =

                "Hello Veloura!%0A%0A" +

                "*New Enquiry*%0A%0A" +

                "Name: " +
                encodeURIComponent(name) +
                "%0A" +

                "Email: " +
                encodeURIComponent(email) +
                "%0A" +

                "Subject: " +
                encodeURIComponent(subject) +
                "%0A%0A" +

                "Message:%0A" +
                encodeURIComponent(message);


            /*
               CHANGE THIS NUMBER
               TO YOUR REAL WHATSAPP NUMBER
            */

            const whatsappNumber =
                "94771234567";


            const url =
                `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;


            window.open(
                url,
                "_blank"
            );


            showToast(
                "Opening WhatsApp ✦"
            );


            /* RESET */

            contactForm.reset();


            if (counter) {

                counter.textContent =
                    "0/500";

            }

        }
    );

}


/* =========================================================
   CLOSE MODAL WHEN CLICK OUTSIDE
========================================================= */

if (modal) {

    modal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === modal
            ) {

                closeProduct();

            }

        }
    );

}


/* =========================================================
   CLOSE CART WITH ESC
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            closeCart();

            closeProduct();

        }

    }
);


/* =========================================================
   OVERLAY CLICK
========================================================= */

if (overlay) {

    overlay.addEventListener(
        "click",
        closeCart
    );

}


/* =========================================================
   NAVIGATION ACTIVE EFFECT
========================================================= */

const navLinks =
    document.querySelectorAll(
        ".nav a"
    );


navLinks.forEach(link => {

    link.addEventListener(
        "click",
        function () {

            navLinks.forEach(
                item =>
                    item.classList.remove(
                        "active"
                    )
            );


            this.classList.add(
                "active"
            );

        }
    );

});


/* =========================================================
   SMOOTH SCROLL
========================================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (event) {

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    });


/* =========================================================
   INITIALIZE WEBSITE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderCakes();

        updateCart();

    }
);