
const PLACES_API = "/api/places";
const REVIEWS_API = "/api/reviews";

// HTML elements
const reviewForm = document.getElementById("reviewForm");
const reviewName = document.getElementById("reviewName");
const reviewDestination = document.getElementById("reviewDestination");
const reviewRating = document.getElementById("reviewRating");
const ratingStars = document.querySelectorAll("#ratingStars button");
const ratingText = document.getElementById("ratingText");
const reviewText = document.getElementById("reviewText");
const reviewMessage = document.getElementById("reviewMessage");
const reviewsContainer = document.getElementById("reviewsContainer");

// Get login token
function getToken() {
    return localStorage.getItem("token") ||
           localStorage.getItem("authToken");
}

// Show message
function showMessage(message, success = false) {
    reviewMessage.textContent = message;
    reviewMessage.style.color = success ? "green" : "red";
}

// Load destinations from MySQL
async function loadDestinations() {
    try {
        const selectedPlaceId = reviewDestination.value;
        const response = await fetch(
            `${PLACES_API}?lang=${window.Language.getLanguage()}`
        );
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load destinations");
        }

        const places = Array.isArray(data)
            ? data
            : data.places || data.data || [];

        reviewDestination.innerHTML =
            '<option value="">Select Destination</option>';

        places.forEach(place => {
            const option = document.createElement("option");
            option.value = place.id;
            option.textContent = place.name;
            reviewDestination.appendChild(option);
        });

        reviewDestination.value = selectedPlaceId;
        if (selectedPlaceId) {
            loadReviews(selectedPlaceId);
        }

        if (places.length === 0) {
            reviewDestination.innerHTML =
                '<option value="">No destinations available</option>';
        }

    } catch (error) {
        console.error("Destination Error:", error);

        reviewDestination.innerHTML =
            '<option value="">Unable to load destinations</option>';
    }
}

// Star rating
ratingStars.forEach(star => {
    star.addEventListener("click", () => {
        const rating = Number(star.dataset.rating);

        reviewRating.value = rating;

        ratingStars.forEach(item => {
            const itemRating = Number(item.dataset.rating);

            item.classList.toggle("active", itemRating <= rating);
        });

        ratingText.textContent = `${rating} out of 5 stars`;
    });
});

// Display reviews
function displayReviews(reviews) {
    reviewsContainer.innerHTML = "";

    if (!reviews || reviews.length === 0) {
        reviewsContainer.innerHTML =
            "<p>No reviews available for this destination.</p>";
        return;
    }

    reviews.forEach(review => {
        const card = document.createElement("div");
        card.className = "review-card";

        const name = document.createElement("h3");
        name.textContent = review.user_name || "User";

        const stars = document.createElement("p");
        stars.textContent = "★".repeat(Number(review.rating)) +
                            "☆".repeat(5 - Number(review.rating));

        const message = document.createElement("p");
        message.textContent = review.review_text;

        const date = document.createElement("small");
        date.textContent = review.created_at
            ? new Date(review.created_at).toLocaleDateString()
            : "";

        card.append(name, stars, message, date);
        reviewsContainer.appendChild(card);
    });
}

// Load reviews for selected destination
async function loadReviews(placeId) {
    if (!placeId) {
        reviewsContainer.innerHTML =
            "<p>Select a destination to view reviews.</p>";
        return;
    }

    try {
        reviewsContainer.innerHTML = "<p>Loading reviews...</p>";

        const response = await fetch(
            `${REVIEWS_API}/place/${placeId}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load reviews");
        }

        displayReviews(data.reviews || []);

    } catch (error) {
        console.error("Review Loading Error:", error);

        reviewsContainer.innerHTML =
            "<p>Unable to load reviews. Please try again.</p>";
    }
}

// Destination change
reviewDestination.addEventListener("change", () => {
    loadReviews(reviewDestination.value);
});

window.addEventListener("languagechange", loadDestinations);

// Submit review
reviewForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const token = getToken();

    if (!token) {
        showMessage("Please login before submitting a review.");
        return;
    }

    const placeId = reviewDestination.value;
    const rating = Number(reviewRating.value);
    const review = reviewText.value.trim();

    if (!placeId) {
        showMessage("Please select a destination.");
        return;
    }

    if (!rating || rating < 1 || rating > 5) {
        showMessage("Please select a star rating.");
        return;
    }

    if (!review) {
        showMessage("Please write your review.");
        return;
    }

    try {
        const response = await fetch(REVIEWS_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                place_id: Number(placeId),
                rating: rating,
                review_text: review
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to submit review");
        }

        showMessage("Review submitted successfully!", true);

        reviewForm.reset();
        reviewRating.value = "";
        ratingText.textContent = "Select your rating";

        ratingStars.forEach(star => {
            star.classList.remove("active");
        });

        await loadReviews(placeId);

    } catch (error) {
        console.error("Submit Review Error:", error);
        showMessage(error.message);
    }
});

// Initialize page
document.addEventListener("DOMContentLoaded", async () => {
    await loadDestinations();

    reviewsContainer.innerHTML =
        "<p>Select a destination to view reviews.</p>";
});
