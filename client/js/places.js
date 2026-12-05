
// ============================================
// HIDDENGEMS - EXPLORE PLACES
// ============================================

const API_URL = "/api/places";

// Image folder inside client/assets
const IMAGE_PATH = "../assets/images/places/";

// HTML elements
const placesContainer = document.getElementById("placesContainer");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const placeCount = document.getElementById("placeCount");
const loadingMessage = document.getElementById("loadingMessage");
const noPlacesMessage = document.getElementById("noPlacesMessage");
const categoryList = document.getElementById("categoryList");
const sortSelect = document.getElementById("sortSelect");
const resetBtn = document.getElementById("resetBtn");

let allPlaces = [];
let selectedCategory = "All";

// Category icons
const categoryIcons = {
    Forts: "🏰",
    Waterfalls: "💧",
    Temples: "🛕",
    Nature: "🌳",
    Historical: "🏛️",
    Caves: "🪨",
    Lakes: "🌊",
    "Hill Viewpoints": "⛰️",
    Other: "📍"
};


// ============================================
// 1. CHECK REQUIRED HTML ELEMENTS
// ============================================

if (!placesContainer) {
    console.error("placesContainer not found in explore.html");
}


// ============================================
// 2. ESCAPE HTML
// ============================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


// ============================================
// 3. NORMALIZE CATEGORY
// ============================================

function normalizeCategory(place) {
    const categoryName = String(
        place.category_name_en ||
        place.category_name ||
        place.category ||
        place.categoryName ||
        ""
    ).toLowerCase();

    if (categoryName.includes("fort")) {
        return "Forts";
    }

    if (
        categoryName.includes("waterfall") ||
        categoryName.includes("seasonal")
    ) {
        return "Waterfalls";
    }

    if (
        categoryName.includes("temple") ||
        categoryName.includes("religious")
    ) {
        return "Temples";
    }

    if (categoryName.includes("cave")) {
        return "Caves";
    }

    if (categoryName.includes("lake")) {
        return "Lakes";
    }

    if (
        categoryName.includes("hill") ||
        categoryName.includes("viewpoint")
    ) {
        return "Hill Viewpoints";
    }

    if (
        categoryName.includes("nature") ||
        categoryName.includes("garden") ||
        categoryName.includes("park")
    ) {
        return "Nature";
    }

    if (
        categoryName.includes("histor") ||
        categoryName.includes("museum") ||
        categoryName.includes("palace")
    ) {
        return "Historical";
    }

    return "Other";
}


// ============================================
// 4. GET CORRECT IMAGE PATH
// ============================================

function getPlaceImage(imageUrl) {
    if (!imageUrl) {
        return "";
    }

    const image = String(imageUrl).trim();

    // Online image
    if (/^https?:\/\//i.test(image)) {
        return image;
    }

    // Image already has a relative parent path
    if (image.startsWith("../")) {
        return image;
    }

    // Database path: assets/images/places/image.jpg
    if (image.startsWith("assets/")) {
        return "../" + image;
    }

    // Database path contains only the filename
    return IMAGE_PATH + encodeURIComponent(image);
}


// ============================================
// 5. NORMALIZE DATABASE PLACE
// ============================================

function normalizePlace(place) {
    return {
        ...place,

        category: normalizeCategory(place),

        location: place.location || "Pune",

        description:
            place.description ||
            "Explore this beautiful destination in Pune.",

        history:
            place.history ||
            "Historical information will be updated soon.",

        about_place:
            place.about_place ||
            place.description ||
            "Information will be updated soon.",

        best_time:
            place.best_time_to_visit ||
            place.best_time ||
            "Check local weather and visiting conditions.",

        entry_fee:
            place.entry_fee || "Check current entry charges",

        opening_hours:
            place.opening_hours || "Check local opening hours",

        travel_tips:
            place.travel_tips ||
            "Follow local rules and keep the area clean.",

        image_url: getPlaceImage(place.image_url)
    };
}


// ============================================
// 6. LOAD PLACES FROM MYSQL DATABASE
// ============================================

async function loadPlaces() {
    if (loadingMessage) {
        loadingMessage.hidden = false;
        loadingMessage.textContent = window.Language.t("Loading destinations...");
    }

    if (placesContainer) {
        placesContainer.innerHTML = "";
    }

    let timeoutId;

    try {
        const controller = new AbortController();

        timeoutId = setTimeout(() => {
            controller.abort();
        }, 10000);

        const language = window.Language.getLanguage();
        const response = await fetch(`${API_URL}?lang=${language}`, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            },
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error("API Error: " + response.status);
        }

        const data = await response.json();

        const apiPlaces = Array.isArray(data)
            ? data
            : data.places;

        if (!Array.isArray(apiPlaces)) {
            throw new Error("Invalid API response.");
        }

        allPlaces = apiPlaces.map(normalizePlace);

        console.log(
            "Places successfully loaded from database:",
            allPlaces.length
        );

        if (allPlaces.length === 0) {
            console.warn("No places found in the database.");
        }

    } catch (error) {
        console.error("Unable to load places:", error);

        allPlaces = [];

        if (loadingMessage) {
            loadingMessage.textContent =
                "Unable to load destinations. Please check that your Node.js server is running.";
        }

    } finally {
        clearTimeout(timeoutId);

        if (loadingMessage) {
            loadingMessage.hidden = true;
        }

        displayPlaces();
    }
}


// ============================================
// 7. DISPLAY PLACE CARDS
// ============================================

function displayPlaces() {
    if (!placesContainer) return;

    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    let filteredPlaces = allPlaces.filter(place => {

        // Category filter
        const matchesCategory =
            selectedCategory === "All" ||
            place.category === selectedCategory;

        // Search filter
        const searchableText = [
            place.name,
            place.location,
            place.description,
            place.category,
            place.history
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        return matchesCategory && matchesSearch;
    });


    // Sorting
    if (sortSelect && sortSelect.value === "az") {
        filteredPlaces.sort((a, b) =>
            String(a.name).localeCompare(String(b.name))
        );
    }

    else if (sortSelect && sortSelect.value === "za") {
        filteredPlaces.sort((a, b) =>
            String(b.name).localeCompare(String(a.name))
        );
    }

    else {
        filteredPlaces.sort((a, b) =>
            Number(b.id) - Number(a.id)
        );
    }


    // Clear old cards
    placesContainer.innerHTML = "";


    // Create cards
    filteredPlaces.forEach(place => {

        const card = document.createElement("article");
        card.className = "place-card";

        const category = place.category || "Other";
       

        const imagePath = place.image_url;

        card.innerHTML = `
            <div class="card-image">
            <span class="card-category">
                ${escapeHTML(category)}
            </span>
        </div>

            <div class="card-body">

                <h3>${escapeHTML(place.name)}</h3>

                <p class="card-location">
                    📍 ${escapeHTML(place.location)}
                </p>

                <p class="card-description">
                    ${escapeHTML(place.description)}
                </p>

                <div class="card-footer">

                    <span class="card-area">
                        ${escapeHTML(place.location.split(",")[0])}
                    </span>

                    <button
                        class="details-btn"
                        type="button"
                        data-place-id="${escapeHTML(place.id)}">
                        View Details →
                    </button>

                </div>

            </div>
        `;

        // Set image safely
        const cardImage = card.querySelector(".card-image");

        if (imagePath) {
            cardImage.style.backgroundImage =
                `linear-gradient(rgba(0,0,0,.12),rgba(0,0,0,.12)), url("${imagePath}")`;

            cardImage.style.backgroundSize = "cover";
            cardImage.style.backgroundPosition = "center";
        }

        // Open popup
        card.querySelector(".details-btn").addEventListener("click", () => {
            showPlaceDetails(place);
        });

        placesContainer.appendChild(card);
    });


    // Update place count
    if (placeCount) {
        placeCount.textContent = filteredPlaces.length;
    }


    // Show or hide no results message
    if (noPlacesMessage) {
        noPlacesMessage.hidden = filteredPlaces.length !== 0;
    }


    // Update subtitle if available
    const resultsSubtitle = document.getElementById("resultsSubtitle");

    if (resultsSubtitle) {
    resultsSubtitle.textContent = window.Language.getLanguage() === "mr"
        ? `${filteredPlaces.length} पर्यटनस्थळे दाखवत आहे`
        : `Showing ${filteredPlaces.length} destination(s)`;
    }
}


// ============================================
// 8. SHOW PLACE DETAILS IN POPUP
// ============================================

function showPlaceDetails(place) {

    const setText = (id, value) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value || "Information not available.";
        }
    };

    setText("modalCategory", place.category);
    setText("modalName", place.name);
    setText("modalLocation", "📍 " + place.location);

    setText("modalDescription", place.description);
    setText("modalHistory", place.history);

    setText("modalBestTime", place.best_time);
    setText("modalEntryFee", place.entry_fee);

    // This field displays database opening_hours
    setText("modalDuration", place.opening_hours);

    // Location information
    setText("modalReach", place.location);

    setText("modalTips", place.travel_tips);


    // Popup image
    const modalImage = document.getElementById("modalImage");

    if (modalImage) {
        modalImage.style.backgroundImage = place.image_url
            ? `url("${place.image_url}")`
            : "linear-gradient(135deg, #315d43, #a4b68c)";

        modalImage.style.backgroundSize = "cover";
        modalImage.style.backgroundPosition = "center";
    }


    // Google Maps link
    const mapLink = document.getElementById("mapLink");

    if (mapLink) {
        let mapQuery;

        if (place.latitude && place.longitude) {
            mapQuery = `${place.latitude},${place.longitude}`;
        } else {
            mapQuery = `${place.name} ${place.location}`;
        }

        mapLink.href =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(mapQuery);

        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";
    }


    // Full details page link
    const fullDetailsLink =
        document.getElementById("fullDetailsLink");

    if (fullDetailsLink && place.id) {
        fullDetailsLink.href =
            `place-details.html?id=${encodeURIComponent(place.id)}`;
    }


    // Open popup
    const placeModal = document.getElementById("placeModal");

    if (placeModal) {
        placeModal.hidden = false;
        document.body.style.overflow = "hidden";
    }
}


// ============================================
// 9. CLOSE POPUP
// ============================================

function closeModal() {

    const placeModal = document.getElementById("placeModal");

    if (placeModal) {
        placeModal.hidden = true;
    }

    document.body.style.overflow = "";
}


// ============================================
// 10. CATEGORY FILTER
// ============================================

if (categoryList) {

    categoryList.addEventListener("click", event => {

        const button = event.target.closest(".category-btn");

        if (!button) return;

        // Remove active class from all buttons
        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        selectedCategory = button.dataset.category || "All";

        const resultsTitle =
            document.getElementById("resultsTitle");

        if (resultsTitle) {
            resultsTitle.textContent =
                selectedCategory === "All"
                    ? "All Destinations"
                    : selectedCategory;
        }

        displayPlaces();
    });
}


// ============================================
// 11. SEARCH
// ============================================

if (searchBtn) {
    searchBtn.addEventListener("click", displayPlaces);
}

if (searchInput) {

    searchInput.addEventListener("input", displayPlaces);

    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            displayPlaces();
        }
    });
}


// ============================================
// 12. SORTING
// ============================================

if (sortSelect) {
    sortSelect.addEventListener("change", displayPlaces);
}


// ============================================
// 13. RESET FILTERS
// ============================================

if (resetBtn) {

    resetBtn.addEventListener("click", () => {

        if (searchInput) {
            searchInput.value = "";
        }

        selectedCategory = "All";

        if (sortSelect) {
            sortSelect.value = "default";
        }

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.toggle(
                "active",
                btn.dataset.category === "All"
            );
        });

        const resultsTitle =
            document.getElementById("resultsTitle");

        if (resultsTitle) {
            resultsTitle.textContent = "All Destinations";
        }

        displayPlaces();
    });
}


// ============================================
// 14. MODAL CLOSE EVENTS
// ============================================

const modalClose = document.getElementById("modalClose");
const modalOverlay = document.getElementById("modalOverlay");

if (modalClose) {
    modalClose.addEventListener("click", closeModal);
}

if (modalOverlay) {
    modalOverlay.addEventListener("click", closeModal);
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeModal();
    }
});


// ============================================
// 15. START EXPLORE PAGE
// ============================================

loadPlaces();

window.addEventListener("languagechange", loadPlaces);
