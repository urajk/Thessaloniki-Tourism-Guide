
// ===================== WEATHER =====================

async function getWeatherData() {
    const geoUrl = 'https://geocoding-api.open-meteo.com/v1/search?name=Thessaloniki';
    const response = await fetch(geoUrl);
    const geoData = await response.json();

    const latitude = geoData.results[0]['latitude'];
    const longitude = geoData.results[0]['longitude'];

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();
    
    const temperature = weatherData.current_weather.temperature;
    const windSpeed = weatherData.current_weather.windspeed;
    const weatherCode = weatherData.current_weather.weathercode;

    const [weatherCondition, weatherImage] = weatherCodeMap[weatherCode];

    document.getElementById("weatherImage").src = weatherImage;
    document.getElementById("weatherTemperature").innerText = temperature;
    document.getElementById("weatherCondition").innerText = weatherCondition;
    document.getElementById("windSpeed").innerText = windSpeed;
}

const weatherCodeMap = {
    0: ["Clear Sky", "/images/weather/sun.jpg"],
    1: ["Mainly Clear", "/images/weather/sun.jpg"],
    2: ["Partly Cloudy", "/images/weather/cloudy.jpg"],
    3: ["Overcast", "/images/weather/overcast.jpg"],
    45: ["Fog", "/images/weather/fog.jpg"],
    48: ["Depositing Rime Fog", "/images/weather/fog.jpg"],
    51: ["Light Drizzle", "/images/weather/rain.jpg"],
    53: ["Moderate Drizzle", "/images/weather/rain.jpg"],
    55: ["Dense Drizzle", "/images/weather/rain.jpg"],
    56: ["Light Freezing Drizzle", "/images/weather/rain.jpg"],
    57: ["Dense Freezing Drizzle", "/images/weather/rain.jpg"],
    61: ["Slight Rain", "/images/weather/rain.jpg"],
    63: ["Moderate Rain", "/images/weather/rain.jpg"],
    65: ["Heavy Rain", "/images/weather/rain.jpg"],
    66: ["Light Freezing Rain", "/images/weather/rain.jpg"],
    67: ["Dense Freezing Rain", "/images/weather/rain.jpg"],
    71: ["Light Snow", "/images/weather/snow.jpg"],
    73: ["Moderate Snow", "/images/weather/snow.jpg"],
    75: ["Heavy Snow", "/images/weather/snow.jpg"],
    77: ["Snow Grains", "/images/weather/snow.jpg"],
    80: ["Slight Rain Showers", "/images/weather/rain.jpg"],
    81: ["Moderate Rain Showers", "/images/weather/rain.jpg"],
    82: ["Violent Rain Showers", "/images/weather/rain.jpg"],
    85: ["Slight Snow Showers", "/images/weather/snow.jpg"],
    86: ["Heavy Snow Showers", "/images/weather/snow.jpg"],
    95: ["Thunderstorm", "/images/weather/thunderstorm.jpg"],
    96: ["Thunderstorm With Slight Hail", "/images/weather/thunderstorm.jpg"],
    99: ["Thunderstorm With Heavy Hail", "/images/weather/thunderstorm.jpg"]
};

getWeatherData();

// ===================== TRAVEL GUIDE: show / hide the map =====================

const mapElem = document.querySelector("#cityMap");      // the map box
const mapButton = document.querySelector("#mapButton");  // the button

if (mapButton) {
 
  mapButton.addEventListener("click", showHide);
}

function showHide() {
  if (mapElem.classList[0] === "map-fade-in") {
    mapElem.classList.remove("map-fade-in");
    mapElem.classList.add("map-fade-out");
    mapButton.textContent = "\u{1F5FA} Show the map";
  } else {
    mapElem.classList.remove("map-fade-out");
    mapElem.classList.add("map-fade-in");
    mapButton.textContent = "\u{1F5FA} Hide the map";
  }
}