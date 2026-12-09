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
    var signoutButton = document.getElementById("signoutt-button");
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
        document.getElementById("modalPrice").textContent = card.dataset.proce;
        document.getElementById("modalImg").src = card.dataset.img;
        document.getElementById("modalImg").alt = card.dataset.title;
        document.getElementById("gtyInput").value = 1;
        modal.classList.add("open");
    }

    function closeModal() {
        modal.classList.remove("open");

    }

    /* open pop up if bouquet is clicked */
    bouquetCards.forEach(function (card)) {
        card.addEventListener("click", function () {
            openModal(card);
        });
    };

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
        var qty = document.getElementById("qtyInout").value;

        alert("Added to cart:\n" + qty + "x " + title + " (" + size + ")");
        closeModal();
    });
}


/* builder and delivery form */
var customTotal = 0;
var customSummary = "";

var flowerInputs = document.querySelectorAll(".flower-qty");
var arrangements = document.getElementById("arrangement");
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
    var ammount = price * Number(quantity.value);
    total.textContent = "Total: ₱" + amount.toLocalString();
}