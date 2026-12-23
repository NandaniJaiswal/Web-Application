const loginButton = document.getElementById("loginButton");

const loginModal = document.getElementById("loginModal");

const signupModal = document.getElementById("signupModal");

const closeLogin = document.getElementById("closeLogin");

const closeSignup = document.getElementById("closeSignup");

const openSignup = document.getElementById("openSignup");

const openLogin = document.getElementById("openLogin");

const loginForm = document.getElementById("loginForm");

const signupForm = document.getElementById("signupForm");


loginButton.addEventListener("click", function () {

    loginModal.showModal();

});

closeLogin.addEventListener("click", function () {

    loginModal.close();

});

openSignup.addEventListener("click", function (event) {

    event.preventDefault();

    loginModal.close();

    signupModal.showModal();

});

closeSignup.addEventListener("click", function () {

    signupModal.close();

});

openLogin.addEventListener("click", function (event) {

    event.preventDefault();

    signupModal.close();

    loginModal.showModal();

});

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Login form submitted successfully!");

    loginModal.close();

});

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName =
        document.getElementById("fullName").value;

    alert("Welcome " + fullName + "! Your account has been created successfully.");

    signupModal.close();

});


loginModal.addEventListener("close", function () {

    loginForm.reset();

});


// ---------- Reset Sign Up Form ----------

signupModal.addEventListener("close", function () {

    signupForm.reset();

});
