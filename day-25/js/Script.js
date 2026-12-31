// SELECT COUNTER ELEMENTS

const display = document.querySelector("#display");

const addButton = document.querySelector("#addButton");

const subtractButton = document.querySelector("#subtractButton");

const resetButton = document.querySelector("#resetButton");


// COUNTER VARIABLE

let count = 0;


// ADD FUNCTION

function addOne() {
    count++;
    display.textContent = count;
}


// SUBTRACT FUNCTION

function subtractOne() {
    count--;
    display.textContent = count;
}


// RESET FUNCTION

function resetCounter() {
    count = 0;
    display.textContent = count;
}


// BUTTON CLICK EVENTS

addButton.addEventListener("click", addOne);

subtractButton.addEventListener("click", subtractOne);

resetButton.addEventListener("click", resetCounter);


// LIVE NAME PREVIEW

const namePreview = document.querySelector("#namePreview");

const greeting = document.querySelector("#greeting");

namePreview.addEventListener("input", function () {

    const name = namePreview.value.trim();

    if (name === "") {
        greeting.textContent = "Hello!";
    } else {
        greeting.textContent = `Hello, ${name}!`;
    }

});


// SIGN-UP FORM HANDLING

const form = document.querySelector("#signupForm");

const message = document.querySelector("#message");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = form.elements["name"].value.trim();

    const email = form.elements["email"].value.trim();

    if (name === "" || !email.includes("@")) {

        message.textContent =
            "Please enter your name and a valid email.";

        message.className = "error";

    } else {

        message.textContent =
            `Thanks, ${name}! You are signed up.`;

        message.className = "success";

        form.reset();

    }

});