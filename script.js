
/* ==============================
   1. SMOOTH SCROLLING
================================ */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        // Story and Box buttons have their own interactions
        if (
            this.classList.contains("story-btn") ||
            this.classList.contains("box-btn")
        ) {
            return;
        }

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            event.preventDefault();
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


/* ==============================
   2. FAVORITE BUTTONS
================================ */

const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(button => {

    button.addEventListener("click", function () {

        this.classList.toggle("liked");

        if (this.classList.contains("liked")) {

            this.textContent = "♥";
            this.style.color = "#B83245";

        } else {

            this.textContent = "♡";
            this.style.color = "#493326";

        }

    });

});


/* ==============================
   3. CART FUNCTIONALITY
================================ */

let cartItems = [];

// Create cart counter
const cartCounter = document.createElement("div");

cartCounter.textContent = "Cart (0)";

cartCounter.style.cssText = `
    position: fixed;
    top: 85px;
    right: 20px;
    background: #D5B28C;
    color: #493326;
    padding: 12px 22px;
    border-radius: 30px;
    font-weight: bold;
    font-size: 14px;
    z-index: 1000;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
`;

document.body.appendChild(cartCounter);


// Create cart notification
const cartMessage = document.createElement("div");

cartMessage.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    background: #604533;
    color: #FFF6EA;
    padding: 15px 25px;
    border: 1px solid #D5B28C;
    border-radius: 10px;
    font-size: 14px;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
`;

document.body.appendChild(cartMessage);


let messageTimer;

function showCartMessage(message) {

    cartMessage.textContent = message;
    cartMessage.style.opacity = "1";

    clearTimeout(messageTimer);

    messageTimer = setTimeout(() => {
        cartMessage.style.opacity = "0";
    }, 2000);

}


// Update cart count
function updateCartCount() {

    cartCounter.textContent = `Cart (${cartItems.length})`;

}


// Add and Remove products
const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productCard = this.closest(".product-card");
        const productName = productCard.querySelector("h3").textContent;

        if (cartItems.includes(productName)) {

            // Remove product
            cartItems = cartItems.filter(item => item !== productName);

            this.textContent = "Add to Cart";
            this.classList.remove("added");

            showCartMessage(`${productName} removed from cart`);

        } else {

            // Add product
            cartItems.push(productName);

            this.textContent = "Remove";
            this.classList.add("added");

            showCartMessage(`${productName} added to cart`);

        }

        updateCartCount();

    });

});


/* ==============================
   4. OUR SWEET STORY
================================ */

const storyButton = document.querySelector(".story-btn");
const storyContent = document.querySelector(".story-content");

if (storyButton && storyContent) {

    const extraStory = document.createElement("p");

    extraStory.textContent =
        "From carefully selected ingredients to every handcrafted detail, " +
        "we believe the sweetest memories are made one chocolate at a time.";

    extraStory.style.cssText = `
        color: #F5E6D2;
        font-size: 15px;
        line-height: 1.9;
        max-width: 620px;
        margin: 0 auto 25px;
        display: none;
        opacity: 0;
        transition: opacity 0.4s ease;
    `;

    storyContent.insertBefore(extraStory, storyButton);

    storyButton.textContent = "Discover Our Story";

    storyButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (extraStory.style.display === "none") {

            extraStory.style.display = "block";

            requestAnimationFrame(() => {
                extraStory.style.opacity = "1";
            });

            this.textContent = "Read Less";

        } else {

            extraStory.style.opacity = "0";

            setTimeout(() => {
                extraStory.style.display = "none";
            }, 400);

            this.textContent = "Discover Our Story";

        }

    });

}


/* ==============================
   5. CREATE YOUR OWN CHOCOLATE BOX
================================ */

const boxButton = document.querySelector(".box-btn");
const boxContent = document.querySelector(".box-content");

if (boxButton && boxContent) {

    // Create the custom box panel
    const boxPanel = document.createElement("div");

    boxPanel.style.cssText = `
        margin-top: 30px;
        padding: 25px;
        background: #493326;
        border: 1px solid rgba(213,178,140,0.4);
        border-radius: 12px;
        display: none;
    `;

    boxPanel.innerHTML = `
        <h3 style="color:#F5E6D2; margin-bottom:10px;">
            Choose Your Flavours
        </h3>

        <p style="color:#D5C0A8; font-size:14px; margin-bottom:20px;">
            Pick your favourite chocolates for your special box.
        </p>

        <div class="flavour-options" style="
            display:flex;
            flex-direction:column;
            gap:14px;
            color:#F5E6D2;
            font-size:14px;
        ">

            <label><input type="checkbox" value="Dark Chocolate"> Dark Chocolate</label>

            <label><input type="checkbox" value="Milk Chocolate"> Milk Chocolate</label>

            <label><input type="checkbox" value="Caramel Crunch"> Caramel Crunch</label>

            <label><input type="checkbox" value="Hazelnut Delight"> Hazelnut Delight</label>

            <label><input type="checkbox" value="White Chocolate"> White Chocolate</label>

            <label><input type="checkbox" value="Strawberry Bliss"> Strawberry Bliss</label>

        </div>

        <p class="box-count" style="
            color:#D5B28C;
            margin-top:20px;
            font-weight:bold;
        ">
            0 flavours selected
        </p>

        <button class="prepare-box-btn" style="
            margin-top:18px;
            padding:12px 22px;
            background:#D5B28C;
            color:#493326;
            border:none;
            border-radius:25px;
            font-weight:bold;
            cursor:pointer;
        ">
            Prepare My Box
        </button>

        <p class="box-result" style="
            color:#F5E6D2;
            margin-top:18px;
            line-height:1.7;
        "></p>
    `;

    boxContent.appendChild(boxPanel);

    const flavourCheckboxes = boxPanel.querySelectorAll(
        'input[type="checkbox"]'
    );

    const boxCount = boxPanel.querySelector(".box-count");
    const prepareButton = boxPanel.querySelector(".prepare-box-btn");
    const boxResult = boxPanel.querySelector(".box-result");

    // Update selected flavour count
    flavourCheckboxes.forEach(checkbox => {

        checkbox.addEventListener("change", function () {

            const selectedFlavours = boxPanel.querySelectorAll(
                'input[type="checkbox"]:checked'
            );

            boxCount.textContent =
                `${selectedFlavours.length} flavours selected`;

            boxResult.textContent = "";

        });

    });


    // Show or hide custom box
    boxButton.addEventListener("click", function (event) {

        event.preventDefault();

        if (boxPanel.style.display === "none") {

            boxPanel.style.display = "block";
            this.textContent = "Close Chocolate Box";

            boxPanel.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

        } else {

            boxPanel.style.display = "none";
            this.textContent = "Build Your Chocolate Box";

        }

    });


    // Prepare custom box
    prepareButton.addEventListener("click", function () {

        const selectedFlavours = [];

        flavourCheckboxes.forEach(checkbox => {

            if (checkbox.checked) {
                selectedFlavours.push(checkbox.value);
            }

        });

        if (selectedFlavours.length === 0) {

            boxResult.textContent =
                "Please choose at least one chocolate flavour.";

            return;

        }

        boxResult.textContent =
            `Your chocolate box is ready! Selected flavours: ${selectedFlavours.join(", ")}. Enjoy your sweet selection!`;

    });

}


/* ==============================
   6. A LOOK INSIDE
================================ */

const insideCards = document.querySelectorAll(".inside-card");

insideCards.forEach(card => {

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");

    const hint = card.querySelector(".inside-hint");

    card.addEventListener("click", function () {

        const wasActive = this.classList.contains("active");

        // Close all cards first
        insideCards.forEach(otherCard => {

            otherCard.classList.remove("active");
            otherCard.setAttribute("aria-expanded", "false");

            const otherHint = otherCard.querySelector(".inside-hint");

            if (otherHint) {
                otherHint.textContent = "Click to reveal";
            }

        });

        // Open only the clicked card
        if (!wasActive) {

            this.classList.add("active");
            this.setAttribute("aria-expanded", "true");

            if (hint) {
                hint.textContent = "Click to close";
            }

        }

    });


    // Keyboard support
    card.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            this.click();

        }

    });

});


/* ==============================
   7. NEWSLETTER FORM
================================ */

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {

    const newsletterMessage = document.createElement("p");

    newsletterMessage.style.cssText = `
        color: #F5E6D2;
        font-size: 14px;
        line-height: 1.7;
        margin-top: 15px;
    `;

    newsletterForm.appendChild(newsletterMessage);

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = this.querySelector(
            'input[type="text"]'
        ).value.trim();

        const email = this.querySelector(
            'input[type="email"]'
        ).value.trim();

        const favourite = this.querySelector("select").value;

        if (!name || !email || !favourite) {

            newsletterMessage.textContent =
                "Please complete all fields.";

            return;

        }

        newsletterMessage.textContent =
            `Thank you, ${name}! Your sweet updates are ready to go.`;

        this.reset();

    });

}

// Chocolate Secret Reveal

const secretBtn = document.querySelector(".secret-btn");
const secretMessage = document.querySelector(".secret-message");

secretBtn.addEventListener("click", function () {

    secretMessage.classList.toggle("show");

    if (secretMessage.classList.contains("show")) {
        secretBtn.textContent = "Hide the Secret";
    } else {
        secretBtn.textContent = "What's the Secret?";
    }

});

// Mobile Hamburger Menu

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});