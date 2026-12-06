
/* ================= MOBILE NAVIGATION ================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* ================= CHAT WINDOW ================= */

const chatButton = document.getElementById("chatButton");
const chatWindow = document.getElementById("chatWindow");
const closeChat = document.getElementById("closeChat");

chatButton.addEventListener("click", function () {
    chatWindow.hidden = !chatWindow.hidden;
});

closeChat.addEventListener("click", function () {
    chatWindow.hidden = true;
});


/* ================= CHAT RESPONSES ================= */

const chatBody = document.getElementById("chatBody");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function addMessage(message, className) {
    const messageElement = document.createElement("div");
    messageElement.className = className;
    messageElement.textContent = message;
    chatBody.appendChild(messageElement);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function getResponse(question) {
    const text = question.toLowerCase();

    if (text.includes("collection") || text.includes("ebook") ||
        text.includes("journal") || text.includes("magazine")) {
        return "Felis offers three digital collections: E-Books, E-Journals and E-Magazines. Visit the Collections section to explore them.";
    }

    if (text.includes("catalogue") || text.includes("koha") ||
        text.includes("search for books")) {
        return "You can access our Online Catalogue through the Library Services section. The catalogue link will be available once the Koha system is connected.";
    }

    if (text.includes("repository") || text.includes("swadah")) {
        return "Visit the Institutional Repository section to access research works and other academic materials. The repository link will be added when the system is ready.";
    }

    if (text.includes("contact") || text.includes("email") ||
        text.includes("help")) {
        return "You can contact the Felis team using the Contact Us section at the bottom of the homepage.";
    }

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to Felis Digital Library. What would you like to explore today?";
    }

    return "Thank you for your question! Please explore the Collections and Services sections, or contact the Felis team for further assistance.";
}


/* ================= QUICK QUESTIONS ================= */

document.querySelectorAll(".quick-question").forEach(function (button) {
    button.addEventListener("click", function () {
        const question = button.dataset.question;

        addMessage(question, "user-message");
        addMessage(getResponse(question), "bot-message");
    });
});


/* ================= CHAT INPUT ================= */

chatForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const question = chatInput.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user-message");
    addMessage(getResponse(question), "bot-message");

    chatInput.value = "";
});


console.log("Welcome to Felis Digital Library!");
