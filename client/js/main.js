
/* ==========================================
   HIDDENGEMS - MAIN JAVASCRIPT
   File: client/js/main.js
========================================== */


/* ==========================================
   1. MOBILE NAVIGATION MENU
========================================== */

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

if (menuIcon && navLinks) {

    menuIcon.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuIcon.setAttribute("aria-expanded", isOpen);

        menuIcon.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuIcon.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuIcon.setAttribute("aria-expanded", "false");

            menuIcon.setAttribute("aria-label", "Open navigation menu");

            menuIcon.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });

    // Close menu when pressing Escape

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuIcon.setAttribute("aria-expanded", "false");

            menuIcon.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

}


/* ==========================================
   2. FEATURED DESTINATION DATA
========================================== */

// Temporary sample data.
// Later, we will get this information from MySQL.

const places = [

    {
        id: "sinhagad",
        name: "Sinhagad Fort",
        location: "Pune, Maharashtra",
        category: "Forts",
        image: "assets/images/sinhagad.jpg",
        description: "Explore the historic fort and enjoy beautiful mountain views."
    },

    {
        id: "pashan-lake",
        name: "Pashan Lake",
        location: "Pashan, Pune",
        category: "Lakes",
        image: "assets/images/pashan-lake.jpg",
        description: "Enjoy peaceful surroundings and beautiful natural scenery."
    },

    {
        id: "pataleshwar",
        name: "Pataleshwar Cave Temple",
        location: "Shivajinagar, Pune",
        category: "Caves",
        image: "assets/images/pataleshwar.jpg",
        description: "Discover ancient rock-cut architecture and history."
    },

    {
        id: "tamhini",
        name: "Tamhini Ghat",
        location: "Pune District, Maharashtra",
        category: "Waterfalls",
        image: "assets/images/tamhini.jpg",
        description: "Experience green valleys, waterfalls and scenic roads."
    },

    {
        id: "vetal-tekdi",
        name: "Vetal Tekdi",
        location: "Pune, Maharashtra",
        category: "Nature Spots",
        image: "assets/images/vetal-tekdi.jpg",
        description: "Enjoy nature walks and panoramic views of Pune."
    }

];


/* ==========================================
   3. DISPLAY FEATURED DESTINATIONS
========================================== */

const featuredPlaces = document.getElementById("featuredPlaces");

function displayFeaturedPlaces() {

    if (!featuredPlaces) {
        return;
    }

    featuredPlaces.innerHTML = "";

    places.forEach(function (place) {

        const placeCard = document.createElement("div");

        placeCard.className = "place-card";

        placeCard.innerHTML = `

            <img
                src="${place.image}"
                alt="${place.name}"
                loading="lazy"
                onerror="this.style.display='none'"
            >

            <div class="place-info">

                <h3>${place.name}</h3>

                <p>
                    <i class="fa-solid fa-location-dot"></i>
                    ${place.location}
                </p>

                <p>${place.description}</p>

                <a href="pages/place-details.html?id=${place.id}">
                    View Details
                    <i class="fa-solid fa-arrow-right"></i>
                </a>

            </div>

        `;

        featuredPlaces.appendChild(placeCard);

    });

}

// Display destination cards when the homepage loads

displayFeaturedPlaces();


/* ==========================================
   4. SEARCH FUNCTIONALITY
========================================== */

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

if (searchForm && searchInput) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const searchValue = searchInput.value.trim();

        if (searchValue === "") {

            alert("Please enter a place name to search.");

            return;

        }

        // Open Explore Places page with search value

        const searchUrl =
            "pages/explore.html?search=" +
            encodeURIComponent(searchValue);

        window.location.href = searchUrl;

    });

}


/* ==========================================
   5. NAVIGATION ACTIVE LINK
========================================== */

const currentPage = window.location.pathname;

document.querySelectorAll(".nav-links a").forEach(function (link) {

    const linkUrl = new URL(link.href);

    if (
        linkUrl.pathname === currentPage &&
        !link.hash
    ) {

        link.classList.add("active");

    }

});


/* ==========================================
   6. HOMEPAGE CONSOLE MESSAGE
========================================== */

console.log("HiddenGems website loaded successfully!");
console.log("Featured destinations displayed:", places.length);
