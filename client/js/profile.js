
document.addEventListener("DOMContentLoaded", function () {

    const editModal = document.getElementById("editModal");
    const editProfileBtn = document.getElementById("editProfileBtn");
    const closeModal = document.getElementById("closeModal");
    const profileForm = document.getElementById("profileForm");
    const logoutBtn = document.getElementById("logoutBtn");

    // Demo profile data
    // Later, this will come from your MySQL database.
    const defaultUser = {
        name: "Guest User",
        email: "guest@example.com",
        phone: ""
    };

    function getUser() {
        try {
            const savedUser = localStorage.getItem("hiddenGemsProfile");
            return savedUser ? JSON.parse(savedUser) : defaultUser;
        } catch (error) {
            return defaultUser;
        }
    }

    function displayProfile(user) {
        document.getElementById("displayName").textContent = user.name;
        document.getElementById("displayEmail").textContent = user.email;
        document.getElementById("profileAvatar").textContent =
            user.name.trim().charAt(0).toUpperCase() || "U";

        document.getElementById("nameValue").textContent = user.name;
        document.getElementById("emailValue").textContent = user.email;
        document.getElementById("phoneValue").textContent =
            user.phone || "Not added";
    }

    let currentUser = getUser();

    displayProfile(currentUser);

    // Open edit modal
    editProfileBtn.addEventListener("click", function () {
        document.getElementById("nameInput").value = currentUser.name;
        document.getElementById("emailInput").value = currentUser.email;
        document.getElementById("phoneInput").value = currentUser.phone;

        editModal.hidden = false;
    });

    // Close modal
    closeModal.addEventListener("click", function () {
        editModal.hidden = true;
    });

    editModal.addEventListener("click", function (event) {
        if (event.target === editModal) {
            editModal.hidden = true;
        }
    });

    // Save profile
    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const updatedUser = {
            name: document.getElementById("nameInput").value.trim(),
            email: document.getElementById("emailInput").value.trim(),
            phone: document.getElementById("phoneInput").value.trim()
        };

        if (!updatedUser.name || !updatedUser.email) {
            alert("Please enter your name and email.");
            return;
        }

        currentUser = updatedUser;

        localStorage.setItem(
            "hiddenGemsProfile",
            JSON.stringify(currentUser)
        );

        displayProfile(currentUser);
        editModal.hidden = true;

        alert("Profile updated successfully!");
    });

    // Logout
    logoutBtn.addEventListener("click", function () {
        const confirmLogout = confirm("Are you sure you want to logout?");

        if (confirmLogout) {
            window.location.href = "login.html";
        }
    });

});
