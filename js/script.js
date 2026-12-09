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