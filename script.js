
// ================= PAGE NAVIGATION =================

function hideAllPages() {

    document.getElementById("welcomePage").classList.add("d-none");

    document.getElementById("loginPage").classList.add("d-none");

    document.getElementById("signupPage").classList.add("d-none");

    document.getElementById("mainPage").classList.add("d-none");

}


function showWelcome() {

    hideAllPages();

    document.getElementById("welcomePage").classList.remove("d-none");

}


function showLogin() {

    hideAllPages();

    document.getElementById("loginPage").classList.remove("d-none");

    document.getElementById("loginPage").classList.add("d-flex");

}


function showSignup() {

    hideAllPages();

    document.getElementById("signupPage").classList.remove("d-none");

    document.getElementById("signupPage").classList.add("d-flex");

}


// ================= SIGN UP FUNCTION =================


async function signupUser(event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    try {
        const response = await fetch('/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const result = await response.json();

        alert(result.message);

        if (response.ok) {
            document.getElementById('signupName').value = '';
            document.getElementById('signupEmail').value = '';
            document.getElementById('signupPassword').value = '';

            showLogin();
        }

    } catch (error) {
        alert('Something went wrong!');
        console.log(error);
    }
}

// ================= LOGIN FUNCTION =================

async function loginUser(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail").value;

    let password = document.getElementById("loginPassword").value;

    try {

        const response = await fetch('/login', {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const result = await response.json();

        if (response.ok) {

            alert("Login Successful! Welcome " + result.name);

            localStorage.setItem("isLoggedIn", "true");

            localStorage.setItem("userEmail", email);

            document.getElementById("loginEmail").value = "";

            document.getElementById("loginPassword").value = "";

            openMainPage();

        }

        else {

            alert(result.message);

        }

    }

    catch (error) {

        console.log("Login Error:", error);

        alert("Something went wrong!");

    }

}

// ================= MAIN PAGE =================

function openMainPage() {

    hideAllPages();

    document.getElementById("mainPage").classList.remove("d-none");

    displayFoodItems();

}


// ================= LOGOUT FUNCTION =================

function logoutUser() {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    cart = [];

    updateCartCount();

    alert("You have logged out successfully!");

    showWelcome();

}


// ================= FOOD MENU =================

let foodList = [

    {
        id: 1,
        name: "Cheese Pizza",
        price: 250,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },

    {
        id: 2,
        name: "Classic Burger",
        price: 150,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },

    {
        id: 3,
        name: "Veg Noodles",
        price: 120,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500"
    },

    {
        id: 4,
        name: "Veg Manchurian",
        price: 160,
        image: "https://orders.popskitchen.in/storage/2024/09/image-170.png"
    },

    {
        id: 5,
        name: "French Fries",
        price: 100,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },

    {
        id: 6,
        name: "Chocolate Cake",
        price: 180,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },

    {
        id: 7,
        name: "Veg Momos",
        price: 130,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
    },

    {
        id: 8,
        name: "Ice Cream",
        price: 90,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    }

];


// ================= DISPLAY FOOD ITEMS =================

function displayFoodItems() {

    let foodContainer = document.getElementById("foodItems");

    foodContainer.innerHTML = "";

    foodList.forEach(function (food) {

        foodContainer.innerHTML += `

            <div class="col-lg-3 col-md-4 col-sm-6">

                <div class="card shadow h-100">

                    <img src="${food.image}"
                        class="card-img-top"
                        alt="${food.name}"
                        style="height:200px; object-fit:cover;">

                    <div class="card-body text-center">

                        <h5 class="card-title text-warning fw-bold">

                            ${food.name}

                        </h5>

                        <p class="card-text">

                            Price: ₹${food.price}

                        </p>

                        <button class="btn btn-warning w-100"
                            onclick="addToCart(${food.id})">

                            Add to Cart

                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// ================= ADD TO CART =================

let cart = [];


function addToCart(foodId) {

    let selectedFood = foodList.find(function (food) {

        return food.id === foodId;

    });

    let existingItem = cart.find(function (item) {

        return item.id === foodId;

    });

    if (existingItem) {

        existingItem.quantity++;

    }

    else {

        cart.push({

            id: selectedFood.id,

            name: selectedFood.name,

            price: selectedFood.price,

            quantity: 1

        });

    }

    updateCartCount();

    alert(selectedFood.name + " added to cart!");

}


// ================= UPDATE CART COUNT =================

function updateCartCount() {

    let totalQuantity = 0;

    cart.forEach(function (item) {

        totalQuantity += item.quantity;

    });

    document.getElementById("cartCount").innerText = totalQuantity;

}


// ================= SHOW CART =================

function showCart() {

    let cartContainer = document.getElementById("cartItems");

    let total = 0;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = "<p class='text-center'>Your cart is empty!</p>";

    }

    cart.forEach(function (item, index) {

        total += item.price * item.quantity;

        cartContainer.innerHTML += `

            <div class="d-flex justify-content-between align-items-center mb-3">

                <div>

                    <strong>${item.name}</strong>

                    <p class="mb-0">

                        ₹${item.price} × ${item.quantity}

                    </p>

                </div>

                <div>

                    <button class="btn btn-sm btn-danger"
                        onclick="changeQuantity(${index}, -1)">

                        -

                    </button>

                    <span class="mx-2">

                        ${item.quantity}

                    </span>

                    <button class="btn btn-sm btn-success"
                        onclick="changeQuantity(${index}, 1)">

                        +

                    </button>

                </div>

            </div>

        `;

    });

    document.getElementById("cartTotal").innerText = total;

    let modalElement = document.getElementById("cartModal");

    let cartModal = bootstrap.Modal.getOrCreateInstance(modalElement);

    cartModal.show();

}


// ================= CHANGE QUANTITY =================

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCartCount();

    showCart();

}


// ================= PLACE ORDER =================

async function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const userEmail = localStorage.getItem("userEmail");

    if (!userEmail) {
        alert("Please login first!");
        return;
    }

    try {

        for (let item of cart) {

            const response = await fetch('/place-order', {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    user_email: userEmail,
                    food_name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }
        }

        alert("Your Order Has Been Placed Successfully! Thank You.");

        cart = [];

        updateCartCount();

        let modalElement = document.getElementById("cartModal");

        let cartModal = bootstrap.Modal.getInstance(modalElement);

        if (cartModal) {
            cartModal.hide();
        }

    } catch (error) {

        console.log("Order Error:", error);

        alert("Order Failed! Please try again.");

    }
}


// ================= RESTORE LOGIN =================

window.onload = function () {

    if (localStorage.getItem("isLoggedIn") === "true") {

        openMainPage();

    }

    else {

        showWelcome();

    }

};
