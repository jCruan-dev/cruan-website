/* account details */
function getUser() {
    try {
        var saved = localStorage.getItem("yamanakaUser");
        return saved ? JSON.parse(saved): null;
    } catch (error) {
        return null;
    }
}

function saveUser(details) {
    try {
        localStorage.setItem("yamanakaUser", JSON.stringify(details));
        return true;
    } catch (error) {
        return false;
    }
}

function removeUser() {
    try {
        localStorage.removeItem("yamanakaUser");
    } catch (error) {

    }
}

var user = getUser();

function updateAccountLink() {
    var accountLink = document.getElementById("account-link");
    if (!accountLink) {
        return;
    }
    var current = getUser();
    if (current) {
        accountLink.textContent = "Hi, " + current.name.split(" ")[0];
    } else {
        accountLink.textContent = "Sign In";
    }
}

updateAccountLink();

/* sign in page */
var signinForm = document.getElementById("signin-form");

if (signinForm) {
    var signinHeading = document.getElementById("signin-heading");
    var signinButton = document.getElementById("signin-button");
    var signoutButton = document.getElementById("signout-button");
    var signinMessage = document.getElementById("signin-message");

    var fieldName = document.getElementById("signin-name");
    var fieldEmail = document.getElementById("signin-email");
    var fieldPhone = document.getElementById("signin-phone");
    var fieldAddress = document.getElementById("signin-address");
    var fieldZip = document.getElementById("signin-zip");

    /* chamge a page depending on whether a user is signed in or not */
    function showSignedIn(person) {
        signinHeading.textContent = "Welcome back, " + person.name.split(" ")[0];
        signinButton.textContent = "Save Details";
        signoutButton.classList.remove("hidden");
    }

    function showSignedOut() {
        signinHeading.textContent = "Sign In";
        signinButton.textContent = "Sign In";
        signoutButton.classList.add("hidden");
    }

    /* automatically fill in forms with account details */
    if (user) {
        fieldName.value = user.name;
        fieldEmail.value = user.email;
        fieldPhone.value = user.phone;
        fieldAddress.value = user.address;
        fieldZip.value = user.zip;
        showSignedIn(user);
    }

    signinForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var details = {
            name: fieldName.value.trim(),
            email: fieldEmail.value.trim(),
            phone: fieldPhone.value.trim(),
            address: fieldAddress.value.trim(),
            zip: fieldZip.value.trim()
        };

        if (saveUser(details)) {
            showSignedIn(details);
            updateAccountLink();
            signinMessage.className = "message success";
            signinMessage.textContent = "You are signed in as " + details.name + ". We will fill in your details when you order.";
        } else {
            signinMessage.className = "message error";
            signinMessage.textContent = "Sorry, your browser would not let us save your details.";
        }
    });

    signoutButton.addEventListener("click", function () {
        removeUser();
        signinForm.reset();
        showSignedOut();
        updateAccountLink();
        signinMessage.className = "message success";
        signinMessage.textContent = "You have signed out."
    });
}

/* for the bouquet collection pop-up in services html */
var modal = document.getElementById("cartModal");
if (modal) {
    var bouquetCards = document.querySelectorAll(".bouquet-card");

    function openModal(card) {
        document.getElementById("modalTitle").textContent = card.dataset.title;
        document.getElementById("modalPrice").textContent = card.dataset.price;
        document.getElementById("modalImg").src = card.dataset.img;
        document.getElementById("modalImg").alt = card.dataset.title;
        document.getElementById("qtyInput").value = 1;
        modal.classList.add("open");
    }

    function closeModal() {
        modal.classList.remove("open");

    }

    /* open pop up if bouquet is clicked */
    bouquetCards.forEach(function (card) {
        card.addEventListener("click", function () {
            openModal(card);
        });
    });

    /* close with the X button */
    document.getElementById("close-modal").addEventListener("click", closeModal);

    /* close when the background is clicked */
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }

    });

    /* add to cart */
    document.getElementById("add-cart").addEventListener("click", function () {
        var title = document.getElementById("modalTitle").textContent;
        var size = document.getElementById("sizeSelect").value;
        var qty = document.getElementById("qtyInput").value;

        alert("Added to cart:\n" + qty + "x " + title + " (" + size + ")");
        closeModal();
    });
}


/* builder and delivery form */
var customTotal = 0;
var customSummary = "";

var flowerInputs = document.querySelectorAll(".flower-qty");
var arrangement = document.getElementById("arrangement");
var quantity = document.getElementById("quantity");
var total = document.getElementById("total");

/* update the delivery total */
function updateTotal() {
    if (!arrangement) {
        return;
    }
    var price = 0;
    if (arrangement.value === "custom"){
        price = customTotal;
    } else {
        price = Number(arrangement.value);
    }
    var amount = price * Number(quantity.value);
    total.textContent = "Total: ₱" + amount.toLocaleString();
}

/* update the bouquet summary */
function updateBouquet() {
    var list = document.getElementById("bouquet-items");
    var stems = 0;
    var money = 0;
    var names = [];
    
    list.innerHTML = "";

    flowerInputs.forEach(function (input) {
        var count = Number(input.value);

        if (count < 0 || isNaN(count)) {
            count = 0;
        }
        if (count > 12) {
            count = 12;
        }
        input.value = count;

        if (count > 0) {
            var cost = count * Number(input.dataset.price);
            var item = document.createElement("li");
            item.textContent = count + "x " + input.dataset.name + " (₱" + cost.toLocaleString() + ")";
            list.appendChild(item);

            stems = stems + count;
            money = money + cost;
            names.push(count + " " + input.dataset.name);
        }
    });

    if (stems === 0) {
        list.innerHTML = "<li>No flowers picked yet.</li>";
    }

    document.getElementById("bouquet-count").textContent = stems;
    document.getElementById("bouquet-total").textContent = "Bouquet total: ₱" + money.toLocaleString();

    customTotal = money;
    customSummary = names.join(", ");
    updateTotal();
}

flowerInputs.forEach(function (input) {
    input.addEventListener("input", updateBouquet);
});

var clearButton = document.getElementById("clear-bouquet");
if (clearButton) {
    clearButton.addEventListener("click", function () {
        flowerInputs.forEach(function (input) {
            input.value = 0;
        });
        updateBouquet();
    });
}

var deliveryForm = document.getElementById("delivery-form");

if (deliveryForm) {
    var zip = document.getElementById("zip");
    var dateInput = document.getElementById("date");
    var timeSelect = document.getElementById("time");
    var card = document.getElementById("card");
    var cardCount = document.getElementById("card-count");
    var deliveryMessage = document.getElementById("delivery-message");

    var nameField = document.getElementById("order-name");
    var phoneField = document.getElementById("order-phone");
    var addressField = document.getElementById("order-address");
    var accountNote = document.getElementById("account-note");

    /* automatic filled in details */
    if (user) {
        nameField.value = user.name;
        phoneField.value = user.phone;
        addressField.value = user.address;
        zip.value = user.zip;
        accountNote.textContent = "Signed in as " + user.name + ". Your details are filled in below. You can still change them for this order.";
    }

    /* zip codes */
    var validZips = ["8714","8709","8707","8721", "8713"];

    /* date */
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, "0");
    var day = String(now.getDate()).padStart(2, "0");
    dateInput.min = now.getFullYear() + "-" + month + "-" + day;

    arrangement.addEventListener("change", updateTotal);
    quantity.addEventListener("input", updateTotal);

    /* characters in the card message */
    card.addEventListener("input", function () {
        cardCount.textContent = card.value.length;
    });

    /* when is the form sent */
    deliveryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var orderName = arrangement.options[arrangement.selectedIndex].text;
        if (arrangement.value === "custom") {
            if (customTotal === 0) {
                deliveryMessage.className = "message error";
                deliveryMessage.textContent = "Your custom bouquet is empty. Pick some flowers in the builder first.";
                return;
            }
            orderName = "Custom Bouquet (" + customSummary + ")";
        }

        var timeText = "";
        if (timeSelect && timeSelect.value !== "") {
            timeText = ", " + timeSelect.value;
        }

        if (validZips.includes(zip.value.trim())) {
            deliveryMessage.className = "message success";
            deliveryMessage.textContent = "Great news, " + nameField.value.trim() + ". We deliver to " + zip.value.trim() + ". " + quantity.value + " x " + orderName + " will go to " + addressField.value.trim() + " on " + dateInput.value + timeText + ".";
        } else {
            deliveryMessage.className = "message error";
            deliveryMessage.textContent = "Sorry, we do not deliver to zip code " + zip.value.trim() + " yet. Try one of: " + validZips.join(", ") + ".";
        }
    });
}

/* for the filter buttons to work */
var filterButtons = document.querySelectorAll(".filter-button[data-filter]");
var galleryItems = document.querySelectorAll(".gallery-item");
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        var filter = button.dataset.filter;

        /* to highlight */
        filterButtons.forEach(function (b) {
            b.classList.remove("active-filter");
        });
        button.classList.add("active-filter");

        /* show match */
        galleryItems.forEach(function (item) {
            if (filter === "all" || item.dataset.category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
});

/* thank you message */
var contactForm = document.getElementById("contact-form");

if (contactForm) {
    var contactMessage = document.getElementById("contact-message");

    /* autofills */
    if (user) {
        document.getElementById("name").value = user.name;
        document.getElementById("email").value = user.email;
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var name = document.getElementById("name").value.trim();
        contactMessage.className = "message success";
        contactMessage.textContent = "Thank you, " + name + "! We got your message and will reply soon.";
        contactForm.reset();
    });
}

/* finalllyyyyyyyy */
/* back to top button */
var topButton = document.createElement("button");
topButton.type = "button";
topButton.className = "back-to-top";
topButton.title = "Back to top";
topButton.textContent = "\u2191"; /* the up arrow */
document.body.appendChild(topButton);

/* show when scrolling */
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

/* scroll scroll to the top when clicked */
topButton.addEventListener("click", function () {
    window.scrollTo({top: 0, behavior: "smooth"});
});

