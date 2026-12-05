const chatForm = document.getElementById("chatForm");
const userMessage = document.getElementById("userMessage");
const chatMessages = document.getElementById("chatMessages");

// Add a message to the chat window
function addMessage(message, sender) {
    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message");
    messageDiv.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    // Use textContent to display text safely
    messageDiv.textContent = message;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Find an answer based on the user's question
function getBotResponse(message) {
    const question = message.toLowerCase();

    if (window.Language.getLanguage() === "mr") {
        if (question.includes("किल्ल") || question.includes("fort")) {
            return "पुण्याजवळील सिंहगड आणि इतर ऐतिहासिक किल्ले पाहा. सिंहगड त्याच्या इतिहासासाठी आणि सुंदर दृश्यांसाठी प्रसिद्ध आहे.";
        }

        if (question.includes("तलाव") || question.includes("lake")) {
            return "पाषाण तलाव हे पक्षीनिरीक्षण आणि शांत वातावरणासाठी प्रसिद्ध निसर्गरम्य ठिकाण आहे.";
        }

        if (question.includes("मंदिर") || question.includes("temple")) {
            return "पुण्यातील ऐतिहासिक पाताळेश्वर लेणी मंदिराला भेट द्या.";
        }

        if (question.includes("निसर्ग") || question.includes("nature")) {
            return "हिरवाई आणि निसर्गरम्य दृश्यांसाठी वेताळ टेकडी आणि ताम्हिणी घाट पाहा.";
        }

        return "पुण्यातील किल्ले, तलाव, मंदिरे आणि निसर्गरम्य ठिकाणांबद्दल मी मदत करू शकतो. एखाद्या ठिकाणाबद्दल विचारा.";
    }

    if (question.includes("fort")) {
        return "You can explore Sinhagad Fort and other historic forts around Pune. Sinhagad is known for its history and scenic views.";
    }

    if (question.includes("lake")) {
        return "Pashan Lake is a popular nature spot in Pune. It is known for birdwatching and peaceful surroundings.";
    }

    if (question.includes("temple")) {
        return "You can visit Pataleshwar Cave Temple, a historic rock-cut temple located in Pune.";
    }

    if (
        question.includes("nature") ||
        question.includes("green") ||
        question.includes("trek")
    ) {
        return "You can explore Vetal Tekdi and Tamhini Ghat for greenery and scenic natural surroundings.";
    }

    if (question.includes("sinhagad")) {
        return "Sinhagad Fort is a historic hill fort near Pune. Visitors enjoy its views, trekking routes and historical importance.";
    }

    if (question.includes("pashan")) {
        return "Pashan Lake is a peaceful location in Pune, especially popular with birdwatchers.";
    }

    if (question.includes("hello") || question.includes("hi")) {
        return "Hello! 😊 How can I help you explore Pune today?";
    }

    if (question.includes("thank")) {
        return "You're welcome! Enjoy discovering Pune with HiddenGems. 😊";
    }

    return "I can help you with forts, lakes, temples and nature places in Pune. Try asking: Suggest some forts in Pune.";
}

// Send a message
function sendMessage(message) {
    const cleanMessage = message.trim();

    if (!cleanMessage) return;

    addMessage(cleanMessage, "user");

    const response = getBotResponse(cleanMessage);

    setTimeout(() => {
        addMessage(response, "bot");
    }, 400);
}

// Form submission
chatForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = userMessage.value;

    sendMessage(message);
    userMessage.value = "";
});

// Suggested question buttons
function sendSuggestion(message) {
    sendMessage(message);
}