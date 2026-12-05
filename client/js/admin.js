// Demo destinations for the admin dashboard
const defaultPlaces = [
    { id: 1, name: "Sinhagad Fort", location: "Pune", category: "Fort" },
    { id: 2, name: "Pashan Lake", location: "Pune", category: "Nature" },
    { id: 3, name: "Tamhini Ghat", location: "Mulshi", category: "Waterfall" },
    { id: 4, name: "Pataleshwar Cave Temple", location: "Pune", category: "Temple" },
    { id: 5, name: "Vetal Tekdi", location: "Pune", category: "Nature" }
];

let places = JSON.parse(localStorage.getItem("adminDemoPlaces")) || defaultPlaces;

const placesTable = document.getElementById("placesTable");
const placeModal = document.getElementById("placeModal");
const placeForm = document.getElementById("placeForm");

function savePlaces() {
    localStorage.setItem("adminDemoPlaces", JSON.stringify(places));
}

function displayPlaces(list = places) {
    placesTable.innerHTML = "";

    if (list.length === 0) {
        placesTable.innerHTML = `
            <tr>
                <td colspan="4">No destinations found.</td>
            </tr>`;
        return;
    }

    list.forEach(place => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = place.name;

        const locationCell = document.createElement("td");
        locationCell.textContent = place.location;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = place.category;

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "action-btn edit-btn";
        editButton.addEventListener("click", () => editPlace(place.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "action-btn delete-btn";
        deleteButton.addEventListener("click", () => deletePlace(place.id));

        actionCell.append(editButton, deleteButton);
        row.append(nameCell, locationCell, categoryCell, actionCell);
        placesTable.appendChild(row);
    });
}

function updateStats() {
    document.getElementById("totalPlaces").textContent = places.length;

    // These counts will be loaded from MySQL after backend integration.
    document.getElementById("totalUsers").textContent = "—";
    document.getElementById("totalCategories").textContent =
        new Set(places.map(place => place.category)).size;
    document.getElementById("totalReviews").textContent = "—";
}

function openAddModal() {
    placeForm.reset();
    document.getElementById("placeId").value = "";
    document.getElementById("modalTitle").textContent = "Add New Place";
    placeModal.classList.add("show");
}

function editPlace(id) {
    const place = places.find(item => item.id === id);
    if (!place) return;

    document.getElementById("placeId").value = place.id;
    document.getElementById("placeName").value = place.name;
    document.getElementById("placeLocation").value = place.location;
    document.getElementById("placeCategory").value = place.category;

    document.getElementById("modalTitle").textContent = "Edit Place";
    placeModal.classList.add("show");
}

function deletePlace(id) {
    const confirmed = confirm("Are you sure you want to delete this place?");
    if (!confirmed) return;

    places = places.filter(place => place.id !== id);
    savePlaces();
    displayPlaces();
    updateStats();
}

placeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const id = document.getElementById("placeId").value;
    const name = document.getElementById("placeName").value.trim();
    const location = document.getElementById("placeLocation").value.trim();
    const category = document.getElementById("placeCategory").value;

    if (!name || !location || !category) {
        alert("Please fill in all fields.");
        return;
    }

    if (id) {
        const place = places.find(item => item.id === Number(id));

        if (place) {
            place.name = name;
            place.location = location;
            place.category = category;
        }
    } else {
        const newId = places.length
            ? Math.max(...places.map(place => place.id)) + 1
            : 1;

        places.push({
            id: newId,
            name,
            location,
            category
        });
    }

    savePlaces();
    displayPlaces();
    updateStats();
    placeModal.classList.remove("show");
});

document.getElementById("addPlaceBtn").addEventListener("click", openAddModal);

document.getElementById("closeModal").addEventListener("click", () => {
    placeModal.classList.remove("show");
});

placeModal.addEventListener("click", event => {
    if (event.target === placeModal) {
        placeModal.classList.remove("show");
    }
});

document.getElementById("searchPlace").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredPlaces = places.filter(place =>
        place.name.toLowerCase().includes(searchText) ||
        place.location.toLowerCase().includes(searchText) ||
        place.category.toLowerCase().includes(searchText)
    );

    displayPlaces(filteredPlaces);
});

// Sidebar active link
document.querySelectorAll(".sidebar nav a").forEach(link => {
    link.addEventListener("click", function () {
        document.querySelectorAll(".sidebar nav a").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Demo logout only
document.getElementById("logoutBtn").addEventListener("click", () => {
    const confirmed = confirm("Do you want to leave the admin page?");
    if (confirmed) {
        window.location.href = "../index.html";
    }
});

// Initial display
displayPlaces();
updateStats();

console.log("HiddenGems Admin Dashboard loaded successfully!");