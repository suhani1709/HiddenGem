
// =====================================
// HIDDENGEMS - PLACE DETAILS
// =====================================

// API URL
const API_URL = "/api/places";

// Image folder path
const IMAGE_PATH = "../assets/images/places/";

// Get place ID or place name from URL
const params = new URLSearchParams(window.location.search);
const requestedPlaceId =
    params.get("id") || params.get("place");

// Get HTML elements
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const placeDetails = document.getElementById("placeDetails");


// =====================================
// 1. FETCH API WITH TIMEOUT
// =====================================

async function fetchWithTimeout(url) {

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, 10000);

    try {

        return await fetch(url, {
            signal: controller.signal
        });

    } finally {

        clearTimeout(timeoutId);

    }
}


// =====================================
// 2. GET CORRECT IMAGE PATH
// =====================================

function getPlaceImage(imageUrl) {

    if (!imageUrl) {
        return "";
    }

    const image = String(imageUrl).trim();

    // If image is online
    if (/^https?:\/\//i.test(image)) {
        return image;
    }

    // Get only the image filename
    const fileName = image.split(/[\\/]/).pop();

    // Return local image path
    return IMAGE_PATH + encodeURIComponent(fileName);
}


// =====================================
// 3. FIND PLACE ID
// =====================================

async function resolvePlaceId(rawPlaceId) {

    if (!rawPlaceId) {
        return null;
    }

    const value = rawPlaceId.trim();

    // If ID is numeric
    if (/^\d+$/.test(value)) {
        return value;
    }

    // Get all places
    const response = await fetchWithTimeout(
        `${API_URL}?lang=${window.Language.getLanguage()}`
    );

    if (!response.ok) {
        throw new Error("Unable to load places from database.");
    }

    const data = await response.json();

    const places = Array.isArray(data)
        ? data
        : data.places || [];

    const normalizedValue = value.toLowerCase();

    // Find place using name or slug
    const matchedPlace = places.find(place => {

        const names = [place.name, place.name_en]
            .filter(Boolean)
            .map(name => String(name).toLowerCase());

        const slugs = names.map(name => name
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""));

        return names.includes(normalizedValue) ||
            slugs.includes(normalizedValue) ||
            slugs.includes(normalizedValue.replace(/\s+/g, "-"));

    });

    return matchedPlace
        ? String(matchedPlace.id)
        : null;
}


// =====================================
// 4. DISPLAY TEXT
// =====================================

function setText(id, value) {

    const element = document.getElementById(id);

    if (!element) {
        return;
    }

    element.textContent =
        value !== null &&
        value !== undefined &&
        String(value).trim() !== ""
            ? value
            : "Information not available";
}


// =====================================
// 5. DISPLAY PLACE IMAGE
// =====================================

function displayPlaceImage(place) {

    const image = document.getElementById("placeImage");

    if (!image) {
        return;
    }

    const imagePath = getPlaceImage(place.image_url);

    image.src = imagePath ||
        "https://placehold.co/1200x600?text=HiddenGems";

    image.alt = place.name || "Place image";

    image.onerror = function () {

        console.error("Image not found:", this.src);

        this.onerror = null;

        this.src =
            "https://placehold.co/1200x600?text=Image+Unavailable";

    };
}


// =====================================
// 6. LOAD PLACE DETAILS
// =====================================

async function loadPlaceDetails() {

    try {

        // Find selected place ID
        const placeId = await resolvePlaceId(requestedPlaceId);

        if (!placeId) {

            throw new Error(
                requestedPlaceId
                    ? "Place not found. Please open the place from Explore Places."
                    : "Place ID is missing in the URL."
            );

        }

        // Fetch selected place
        const response = await fetchWithTimeout(
            `${API_URL}/${encodeURIComponent(placeId)}?lang=${window.Language.getLanguage()}`
        );

        if (!response.ok) {
            throw new Error("Unable to load place details.");
        }

        const data = await response.json();

        const place = data.place || data;

        if (!place || !place.id) {
            throw new Error("Selected place was not found.");
        }


        // =====================================
        // BASIC INFORMATION
        // =====================================

        setText("placeName", place.name);

        setText("placeLocation", place.location);

        setText(
            "placeCategory",
            place.category_name ||
            place.category ||
            (place.category_id
                ? `Category ${place.category_id}`
                : null)
        );


        // =====================================
        // ABOUT THIS PLACE
        // =====================================

        setText("placeDescription", place.description);

        setText(
            "aboutPlace",
            place.about_place || place.description
        );


        // =====================================
        // HISTORY
        // =====================================

        setText("placeHistory", place.history);

        setText("historicalEvents", place.historical_events);

        setText(
            "historicalSignificance",
            place.historical_significance
        );


        // =====================================
        // VISITOR INFORMATION
        // =====================================

        setText(
            "bestTime",
            place.best_time_to_visit || place.best_time
        );

        setText("entryFee", place.entry_fee);

        setText("openingHours", place.opening_hours);

        setText("closingHours", place.closing_hours);

        setText("visitingDuration", place.visiting_duration);


        // =====================================
        // TRAVEL INFORMATION
        // =====================================

        setText("howToReach", place.how_to_reach);

        setText(
            "travelTips",
            place.travel_tips || place.safety_information
        );


        // =====================================
        // IMPORTANT FACTS
        // =====================================

        setText("importantFacts", place.important_facts);


        // =====================================
        // DISPLAY PLACE IMAGE
        // =====================================

        displayPlaceImage(place);


        // =====================================
        // PAGE TITLE
        // =====================================

        document.title = `${place.name} | HiddenGems Pune`;


        // =====================================
        // SHOW DETAILS
        // =====================================

        if (loading) {
            loading.hidden = true;
        }

        if (errorMessage) {
            errorMessage.hidden = true;
        }

        if (placeDetails) {
            placeDetails.hidden = false;
        }

    } catch (error) {

        console.error("Place Details Error:", error);

        const message =
            error.name === "AbortError"
                ? "Server did not respond within 10 seconds. Check your server."
                : error.message === "Failed to fetch"
                    ? "Cannot connect to the API. Check whether your server is running."
                    : error.message;

        showError(message);

    }
}


// =====================================
// 7. DISPLAY ERROR
// =====================================

function showError(message) {

    if (loading) {
        loading.hidden = true;
    }

    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.hidden = false;
    }

    if (placeDetails) {
        placeDetails.hidden = true;
    }

}


// =====================================
// 8. START LOADING
// =====================================

loadPlaceDetails();

window.addEventListener("languagechange", loadPlaceDetails);
