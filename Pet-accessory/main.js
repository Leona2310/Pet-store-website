// Function to handle user registration
function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Get stored users from localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if the email is already registered
    if (users.some(user => user.email === email)) {
        alert("Email already registered! Please log in.");
        return;
    }

    // Add new user and store in localStorage
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! You can now log in.");
    window.location.href = "index.html"; // Redirect to login page
}

// Function to handle user login
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    // Get stored users from localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Find user
    let user = users.find(user => user.email === email && user.password === password);

    if (user) {
        alert("Login successful! Welcome, " + user.name);

        // Store user session in localStorage
        localStorage.setItem("loggedInUser", email);

        window.location.href = "store.html"; // Redirect to store page
    } else {
        alert("Invalid email or password. Please try again.");
    }
}

// Function to check if a user is logged in
function checkLoginStatus() {
    let loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
        document.getElementById("user-status").innerText = "Logged in as " + loggedInUser;
        document.getElementById("logout-btn").style.display = "block";
    } else {
        document.getElementById("user-status").innerText = "Not logged in";
        document.getElementById("logout-btn").style.display = "none";
    }
}

// Function to handle user logout
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    alert("You have been logged out.");
    window.location.href = "index.html"; // Redirect to login page
}


//sus

document.addEventListener("DOMContentLoaded", () => {
    let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

    // Toggle Filter Sidebar
    const filterBtn = document.getElementById("filter-btn");
    const filterSidebar = document.getElementById("filter-sidebar");
    const closeFilterBtn = document.getElementById("close-filter");
    const overlay = document.getElementById("overlay");

    filterBtn.addEventListener("click", () => {
        filterSidebar.classList.add("open");
        overlay.style.display = "block";
    });

    closeFilterBtn.addEventListener("click", () => {
        filterSidebar.classList.remove("open");
        overlay.style.display = "none";
    });

    overlay.addEventListener("click", () => {
        filterSidebar.classList.remove("open");
        overlay.style.display = "none";
    });

    
    // Apply Filters
    document.getElementById("apply-filters").addEventListener("click", () => {
        const selectedFilters = Array.from(document.querySelectorAll("input[name='filter']:checked")).map(el => el.value);
        const maxPrice = document.getElementById("price-filter").value;

        document.querySelectorAll(".product").forEach(product => {
            const category = product.classList[1];
            const price = parseInt(product.getAttribute("data-price"));

            let show = true;

            if (selectedFilters.length > 0 && !selectedFilters.includes(category)) {
                show = false;
            }

            if (maxPrice && price > maxPrice) {
                show = false;
            }

            product.style.display = show ? "block" : "none";
        });

        filterSidebar.classList.remove("open");
        overlay.style.display = "none";
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    const cartContainer = document.getElementById("cart-items");
    const totalAmount = document.getElementById("total-amount");
    const checkoutForm = document.getElementById("checkout-form");

    // Temporary storage to maintain cart items during the session
    let cartItems = [];

    // Load cart from sessionStorage (if available)
    if (sessionStorage.getItem("cart")) {
        cartItems = JSON.parse(sessionStorage.getItem("cart"));
    }

    // Function to update sessionStorage & cart display
    function updateCart() {
        sessionStorage.setItem("cart", JSON.stringify(cartItems));

        if (cartContainer) {
            cartContainer.innerHTML = "";
            let total = 0;

            cartItems.forEach((item, index) => {
                let div = document.createElement("div");
                div.classList.add("cart-item");
                
                div.innerHTML = `
                    <img src="${item.imgSrc}" alt="${item.name}" width="50">
                    <p>${item.name}</p>
                    <p>₹${item.price}</p>
                    <button class="remove-item" data-index="${index}">Remove</button>
                `;

                cartContainer.appendChild(div);
                total += parseInt(item.price);
            });

            totalAmount.innerText = `Total: ₹${total}`;

            // Add remove button functionality
            document.querySelectorAll(".remove-item").forEach(button => {
                button.addEventListener("click", function () {
                    let index = this.getAttribute("data-index");
                    cartItems.splice(index, 1);
                    updateCart();
                });
            });
        }
    }

    // Adding items to the cart from store.html
    addToCartButtons.forEach(button => {
        button.addEventListener("click", function () {
            let product = this.parentElement;
            let name = product.querySelector("p").innerText;
            let price = product.getAttribute("data-price");
            let imgSrc = product.querySelector("img").src;

            cartItems.push({ name, price, imgSrc });

            updateCart();
            alert("Item added to cart!");
        });
    });

    // Handle form submission in cart.html
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("name").value;
            let phone = document.getElementById("phone").value;
            let email = document.getElementById("email").value;
            let address = document.getElementById("address").value;

            if (!name || !phone || !email || !address) {
                alert("Please fill in all fields.");
                return;
            }

            alert(`Order placed successfully! Thank you, ${name}.`);
            sessionStorage.removeItem("cart"); // Clear cart after checkout
            cartItems = [];
            updateCart();
            checkoutForm.reset();
        });
    }

    // Initialize cart if on cart.html
    updateCart();
});

document.addEventListener("DOMContentLoaded", function () {
    loadReviews();

    document.getElementById("review-form").addEventListener("submit", function (event) {
        event.preventDefault();
        addReview();
    });
});

// Load reviews from localStorage
function loadReviews() {
    let reviewsContainer = document.getElementById("reviews-container");
    reviewsContainer.innerHTML = "";
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    if (reviews.length === 0) {
        reviewsContainer.innerHTML = "<p>No reviews yet. Be the first to leave a review!</p>";
    } else {
        reviews.forEach(review => {
            let reviewCard = document.createElement("div");
            reviewCard.classList.add("review-card");

            let imageHtml = review.image ? `<img src="${review.image}" class="review-image" alt="User Image">` : "";

            reviewCard.innerHTML = `
                ${imageHtml}
                <div class="review-content">
                    <strong>${review.name}</strong>
                    <p class="review-stars">${"⭐".repeat(review.rating)}</p>
                    <p>${review.text}</p>
                </div>
            `;

            reviewsContainer.appendChild(reviewCard);
        });
    }
}

// Add a new review
function addReview() {
    let name = document.getElementById("reviewer-name").value.trim();
    let text = document.getElementById("review-text").value.trim();
    let rating = parseInt(document.getElementById("review-rating").value);
    let imageInput = document.getElementById("review-image");
    let image = "";

    if (imageInput.files.length > 0) {
        let reader = new FileReader();
        reader.onload = function (event) {
            image = event.target.result;
            saveReview(name, text, rating, image);
        };
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        saveReview(name, text, rating, image);
    }
}

// Save review to localStorage
function saveReview(name, text, rating, image) {
    if (name === "" || text === "") {
        alert("Please fill in all fields.");
        return;
    }

    let newReview = { name, text, rating, image };
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.push(newReview);
    localStorage.setItem("reviews", JSON.stringify(reviews));

    alert("Review submitted successfully!");
    document.getElementById("review-form").reset();
    loadReviews();
}


document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields!");
            return;
        }

        // Simulate form submission success
        alert(`Thank you, ${name}! Your message has been sent.`);
        contactForm.reset();
    });
});


document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let name = document.getElementById("contact-name").value.trim();
        let email = document.getElementById("contact-email").value.trim();
        let message = document.getElementById("contact-message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
            return;
        }

        if (!validateEmail(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you for reaching out, " + name + "! We will get back to you soon.");
        contactForm.reset();
    });

    function validateEmail(email) {
        let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
