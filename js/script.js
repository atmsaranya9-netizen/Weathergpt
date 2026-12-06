function openDashboard() {
    window.location.href = "dashboard.html";
}
// Convert weather codes into readable conditions
function getWeatherCondition(code) {
    if (code === 0) return "Clear Sky";
    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Cloudy";
    if ([45, 48].includes(code)) return "Fog";
    if ([51, 53, 55, 56, 57].includes(code)) {
        return "Drizzle";
    }
    if ([61, 63, 65, 66, 67].includes(code)) {
        return "Rain";
    }
    if ([71, 73, 75, 77].includes(code)) {
        return "Snow";
    }
    if ([80, 81, 82].includes(code)) {
        return "Rain Showers";
    }
    if ([85, 86].includes(code)) {
        return "Snow Showers";
    }
    if ([95, 96, 99].includes(code)) {
        return "Thunderstorm";
    }
    return "Weather data available";
}
// Search live weather
async function searchWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const message = document.getElementById("message");
    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }
    message.textContent = "Loading weather data...";
    try {
        // Step 1: Find the city location
        const geoURL =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) +
            "&count=1&language=en&format=json&countryCode=IN";
        const geoResponse = await fetch(geoURL);
        if ( geoResponse.ok) {
            throw new Error("Unable to find location.");
        }
        const geoData = await geoResponse.json();
        if (!geoData.results || geoData.results.length === 0) {
            message.textContent = "Indian city not found. Try another city.";
            return;
        }
        const location = geoData.results[0];
        const latitude = location.latitude;
        const longitude = location.longitude;
        // Step 2: Get current weather
        const weatherURL =
            "https://api.open-meteo.com/v1/forecast" +
            "?latitude=" + latitude +
            "&longitude=" + longitude +
            "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
            "&timezone=auto";
        const weatherResponse = await fetch(weatherURL);
        if (!weatherResponse.ok) {
            throw new Error("Weather data unavailable.");
        }
        const weatherData = await weatherResponse.json();
        const current = weatherData.current;
        // Step 3: Display weather details
        document.getElementById("temperature").textContent =
            current.temperature_2m + " °C";
        document.getElementById("humidity").textContent =
            current.relative_humidity_2m + " %";
        document.getElementById("windSpeed").textContent =
            current.wind_speed_10m + " km/h";
        document.getElementById("weatherCondition").textContent =
            getWeatherCondition(current.weather_code);
        message.textContent =
            "Live weather for " +
            location.name + ", " +
            (location.admin1 ? location.admin1 + ", " : "") +
            location.country;
            renderCityModules(location.name);
    } catch (error) {
        message.textContent =
            "Unable to load weather. Please check your internet connection and try again.";
        console.log(error);
    }
}
function renderCityModules(city) {
    const oldSection = document.getElementById("cityModules");
    if (oldSection) {
        oldSection.remove();
    }
    const modules = [
        ["🌤️", "Weather Forecasting", "Weather forecast for " + city],
        ["🚨", "Disaster Alerts", "Weather-related alerts for " + city],
        ["🛰️", "Satellite Insights", "Satellite information for " + city],
        ["🗺️", "Geospatial Maps", "Location maps for " + city],
        ["🌀", "Cyclone Tracker", "Cyclone updates for " + city],
        ["🌊", "Flood Monitoring", "Flood information for " + city],
        ["🚗", "Transportation", "Travel information for " + city],
        ["🌫️", "Air Quality Index", "Air quality information for " + city],
        ["🌍", "Climate Analysis", "Climate information for " + city],
        ["🆘", "Emergency Guide", "Emergency guidance for " + city]
    ];
    const section = document.createElement("section");
    section.id = "cityModules";
    section.className = "modules-section";
    const heading = document.createElement("h2");
    heading.textContent = "Weather Intelligence for " + city;
    section.appendChild(heading);
    const grid = document.createElement("div");
    grid.className = "modules-grid";
    modules.forEach(function(module) {
        const card = document.createElement("div");
        card.className = "module-card";
        const icon = document.createElement("div");
        icon.textContent = module[0];
        const title = document.createElement("h3");
        title.textContent = module[1];
        const description = document.createElement("p");
        description.textContent = module[2];
        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(description);
        grid.appendChild(card);
    });
    section.appendChild(grid);
    const weatherGrid = document.querySelector(".weather-metrics-grid");
    weatherGrid.insertAdjacentElement("afterend", section);
}