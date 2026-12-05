const map = L.map("map").setView([18.5204, 73.8567], 11);

const tileLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const statusMessage = document.getElementById("statusMessage");
const currentLocationInput = document.getElementById("currentLocation");
const destinationInput = document.getElementById("destination");
const routeSummary = document.getElementById("routeSummary");
const directionsList = document.getElementById("directionsList");
const locateMeButton = document.getElementById("locateMe");
const findRouteButton = document.getElementById("findRoute");
const startTrackingButton = document.getElementById("startTracking");
const startNavigationButton = document.getElementById("startNavigation");
const stopTrackingButton = document.getElementById("stopTracking");

const places = [
    { name: "Sinhagad Fort", location: "Sinhagad, Pune", lat: 18.3663, lng: 73.7559 },
    { name: "Pashan Lake", location: "Pashan, Pune", lat: 18.5362, lng: 73.7858 },
    { name: "Pataleshwar Cave Temple", location: "Shivajinagar, Pune", lat: 18.5267, lng: 73.8493 },
    { name: "Vetal Tekdi", location: "Pune", lat: 18.5260, lng: 73.8240 },
    { name: "Tamhini Ghat", location: "Mulshi region, Pune", lat: 18.45, lng: 73.40 }
];

places.forEach(place => {
    L.marker([place.lat, place.lng]).addTo(map)
        .bindPopup("<strong>" + place.name + "</strong><br>" + place.location);
});

tileLayer.on("tileerror", () => setStatus("Map tiles did not load. Check your internet connection."));

let currentCoordinates = null;
let routeOriginCoordinates = null;
let destinationCoordinates = null;
let resolvedDestinationName = "";
let currentMarker = null;
let startMarker = null;
let destinationMarker = null;
let routeLine = null;
let watchId = null;
let lastRouteUpdate = 0;
let lastRoutePosition = null;

function setStatus(message) {
    statusMessage.textContent = window.Language.t(message);
}

function normalizeName(value) {
    return value.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

function findKnownPlace(query) {
    const normalized = normalizeName(query);
    if (!normalized || normalized === "pune") return null;
    return places.find(place => {
        const name = normalizeName(place.name);
        return name === normalized || name.includes(normalized) ||
            (normalized.length >= 5 && normalized.includes(name));
    }) || null;
}

function parseCoordinates(value) {
    const match = value.trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);
    if (!match) return null;
    const lat = Number(match[1]);
    const lng = Number(match[2]);
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
    return L.latLng(lat, lng);
}

async function geocodePlace(query) {
    const knownPlace = findKnownPlace(query);
    if (knownPlace) return L.latLng(knownPlace.lat, knownPlace.lng);

    const viewbox = "73.0,19.2,74.6,17.9";
    const url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=in&viewbox=" +
        viewbox + "&bounded=1&q=" + encodeURIComponent(query + ", Pune, Maharashtra, India");
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Place search is unavailable. Check your internet connection.");
    const results = await response.json();
    if (!results.length) throw new Error("Could not find that place near Pune. Check the name and try again.");
    return L.latLng(Number(results[0].lat), Number(results[0].lon));
}

function startLiveTracking() {
    if (!navigator.geolocation) {
        setStatus("This browser does not support location services. Enter a start location instead.");
        return;
    }
    if (watchId !== null) {
        setStatus("Live location tracking is already running.");
        return;
    }

    setStatus("Waiting for location permission...");
    watchId = navigator.geolocation.watchPosition(position => {
        const next = L.latLng(position.coords.latitude, position.coords.longitude);
        const moved = currentCoordinates ? currentCoordinates.distanceTo(next) : 0;
        currentCoordinates = next;
        currentLocationInput.value = next.lat.toFixed(5) + ", " + next.lng.toFixed(5);

        if (!currentMarker) currentMarker = L.marker(next).addTo(map).bindPopup("Your live location");
        else currentMarker.setLatLng(next);

        map.panTo(next);
        setStatus("Live location updated. Enter a destination to get a route.");
        if (destinationCoordinates && moved >= 100 && Date.now() - lastRouteUpdate >= 30000) {
            getDirections(true);
        }
    }, error => {
        watchId = null;
        if (error.code === 1) setStatus("Location permission denied. Allow location access or type a start location.");
        else if (error.code === 2) setStatus("Your location is unavailable. Type a start location instead.");
        else setStatus("Location request timed out. Try again or type a start location.");
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
}

function stopLiveTracking() {
    if (watchId !== null) navigator.geolocation.clearWatch(watchId);
    watchId = null;
    setStatus("Live location tracking stopped.");
}

async function requestRoute(start, end) {
    const coordinates = start.lng + "," + start.lat + ";" + end.lng + "," + end.lat;
    const url = "https://router.project-osrm.org/route/v1/driving/" + coordinates +
        "?overview=full&geometries=geojson&steps=true&alternatives=false";
    const response = await fetch(url);
    if (!response.ok) throw new Error("Driving route service is unavailable. Check your internet connection.");
    const data = await response.json();
    if (data.code !== "Ok" || !data.routes || !data.routes.length) {
        throw new Error("No drivable route was found between those locations.");
    }
    return data.routes[0];
}

function formatDuration(seconds) {
    const totalMinutes = Math.max(1, Math.round(seconds / 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours ? hours + " hr " + minutes + " min" : totalMinutes + " min";
}

function instructionText(step) {
    const maneuver = step.maneuver || {};
    const road = step.name ? " onto " + step.name : "";
    const direction = maneuver.modifier ? " " + maneuver.modifier : "";
    const action = {
        depart: "Head" + direction,
        arrive: "Arrive at your destination",
        turn: "Turn" + direction,
        continue: "Continue",
        "new name": "Continue",
        merge: "Merge" + direction,
        "on ramp": "Take the ramp" + direction,
        "off ramp": "Take the exit" + direction,
        fork: "Keep" + direction,
        "end of road": "At the end of the road, turn" + direction,
        roundabout: "Enter the roundabout",
        rotary: "Enter the rotary"
    };
    const text = action[maneuver.type] || "Continue";
    if (maneuver.type === "arrive") return text;
    return text + road;
}

function showDirections(route) {
    const duration = formatDuration(route.duration);
    const arrival = new Date(Date.now() + route.duration * 1000);
    const arrivalTime = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(arrival);
    routeSummary.innerHTML = "<h3>Approximate driving route</h3><p><strong>Distance:</strong> " +
        (route.distance / 1000).toFixed(1) + " km</p><p><strong>Typical drive (no live traffic):</strong> " + duration +
        "</p><p><strong>Approximate arrival:</strong> " + arrivalTime + "</p><small>Road-network estimate only; live traffic, stops, and closures are not included. Open Google Maps for current traffic.</small>";
    directionsList.replaceChildren();

    const steps = (route.legs || []).flatMap(leg => leg.steps || []);
    steps.forEach((step, index) => {
        const row = document.createElement("div");
        row.className = "direction-step";
        const title = document.createElement("strong");
        title.textContent = (index + 1) + ". " + instructionText(step);
        const detail = document.createElement("span");
        detail.textContent = (step.distance >= 1000 ? (step.distance / 1000).toFixed(1) + " km" : Math.round(step.distance) + " m") +
            " · " + formatDuration(step.duration);
        row.append(title, detail);
        directionsList.appendChild(row);
    });
}

async function getDirections(isRefresh) {
    const startText = currentLocationInput.value.trim();
    const destinationText = destinationInput.value.trim();
    if (!destinationText) {
        setStatus("Enter a destination, such as Sinhagad Fort.");
        return false;
    }
    if (!startText && !currentCoordinates) {
        setStatus("Enter a start location or select the GPS button.");
        return false;
    }

    findRouteButton.disabled = true;
    if (!isRefresh) setStatus("Finding the locations and calculating the route...");
    try {
        routeOriginCoordinates = parseCoordinates(startText) ||
            (startText ? await geocodePlace(startText) : currentCoordinates);
        if (normalizeName(destinationText) !== normalizeName(resolvedDestinationName) || !destinationCoordinates) {
            destinationCoordinates = parseCoordinates(destinationText) || await geocodePlace(destinationText);
            resolvedDestinationName = destinationText;
        }

        const route = await requestRoute(routeOriginCoordinates, destinationCoordinates);
        if (startMarker) map.removeLayer(startMarker);
        startMarker = L.marker(routeOriginCoordinates).addTo(map).bindPopup("Route start");
        if (destinationMarker) map.removeLayer(destinationMarker);
        destinationMarker = L.marker(destinationCoordinates).addTo(map).bindPopup(destinationText);
        if (routeLine) map.removeLayer(routeLine);
        routeLine = L.polyline(route.geometry.coordinates.map(point => [point[1], point[0]]), {
            color: "#16845b", weight: 6, opacity: 0.9
        }).addTo(map);
        map.fitBounds(routeLine.getBounds(), { padding: [36, 36] });
        showDirections(route);
        lastRoutePosition = currentCoordinates;
        lastRouteUpdate = Date.now();
        setStatus("Route shown. Drive time is estimated and does not include live traffic.");
        return true;
    } catch (error) {
        setStatus(error.message || "Could not calculate the route.");
        return false;
    } finally {
        findRouteButton.disabled = false;
    }
}

async function startNavigation() {
    if (!currentLocationInput.value.trim() && !currentCoordinates) {
        startLiveTracking();
        setStatus("Waiting for GPS. You can also type a start location.");
        const startedAt = Date.now();
        while (!currentCoordinates && Date.now() - startedAt < 20000) {
            await new Promise(resolve => setTimeout(resolve, 300));
        }
    }
    if (!await getDirections()) return;

    const origin = routeOriginCoordinates.lat + "," + routeOriginCoordinates.lng;
    const destination = destinationCoordinates.lat + "," + destinationCoordinates.lng;
    const url = "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(origin) +
        "&destination=" + encodeURIComponent(destination) + "&travelmode=driving&dir_action=navigate";
    setStatus("Opening Google Maps for driving navigation...");
    window.open(url, "_blank", "noopener");
}

currentLocationInput.addEventListener("change", () => { currentCoordinates = null; });
destinationInput.addEventListener("input", () => {
    destinationCoordinates = null;
    resolvedDestinationName = "";
});
locateMeButton.addEventListener("click", startLiveTracking);
startTrackingButton.addEventListener("click", startLiveTracking);
findRouteButton.addEventListener("click", () => getDirections(false));
startNavigationButton.addEventListener("click", startNavigation);
stopTrackingButton.addEventListener("click", stopLiveTracking);
window.addEventListener("pagehide", stopLiveTracking);


