const apiKey = "005a44f19d184c14bdf155130251111"; 
const findBtn = document.getElementById("findBtn");
const searchInput = document.getElementById("searchInput");
const weatherContainer = document.getElementById("weatherContainer");

function getWeatherIcon(data) {
    return `https:${data.condition.icon}`;
}

async function getWeather(city = "Cairo") {
    try {
        const res = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`
        );
        const data = await res.json();

        if (!data.forecast || data.error) {
            weatherContainer.innerHTML = `<p class="text-center text-danger mt-5">City not found! Please try again.</p>`;
            return;
        }

        displayWeather(data);
    } catch (err) {
        // console.error(err);
        weatherContainer.innerHTML = `<p class="text-center text-danger mt-5">Error fetching data. Check your API key or connection.</p>`;
    }
}

function displayWeather(data) {
    weatherContainer.innerHTML = "";


    const current = data.current;
    const locationName = data.location.name;
    const forecastToday = data.forecast.forecastday[0].day;
    
    const dateCurrent = new Date(current.last_updated.replace(' ', 'T'));
    const weekdayCurrent = dateCurrent.toLocaleDateString("en-US", { weekday: "long" });
    const dateFormatted = dateCurrent.toLocaleDateString("en-US", { day: "numeric" }) + dateCurrent.toLocaleDateString("en-US", { month: "long" });
    
    const mainIconUrl = current.is_day ? getWeatherIcon(current) : 'moon-icon.png'; // Use moon-icon for night

    const currentCard = `
        <div class="col-md-4 custom-card current-day">
            <div class="top-bar">
                <span class="day">${weekdayCurrent}</span>
                <span class="date">${dateFormatted}</span>
            </div>
            <div class="location-name">${locationName}</div>
            <div class="temp-section">
                <div class="main-temp">${Math.round(current.temp_c)}°C</div>
                <img src="${current.is_day ? getWeatherIcon(current) : './imgs/113.png'}" alt="${current.condition.text}" class="weather-icon">
            </div>
            <div class="condition">${current.condition.text}</div>
            <div class="details">
                <div class="item">
                    <img src="./imgs/icon-umberella.png"
                    <span>${current.humidity}%</span>
                </div>
                <div class="item">
                    <img src="./imgs/icon-wind.png" 
                    <span>${current.wind_kph}km/h</span>
                </div>
                <div class="item">
                    <img src="./imgs/icon-compass.png" 
                    <span>${current.wind_dir}</span>
                </div>
            </div>
        </div>
    `;
    
    weatherContainer.innerHTML += currentCard;
    
    const forecastDays = data.forecast.forecastday;
    for (let i = 1; i < forecastDays.length; i++) {
        const day = forecastDays[i];
        const date = new Date(day.date);
        const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
        
        const card = `
            <div class="col-md-4 custom-card forecast-day">
                <div class="top-bar">
                    <span class="day">${weekday}</span>
                </div>
                <div class="temp-section-forecast">
                    <img src="${getWeatherIcon(day.day)}" alt="${day.day.condition.text}" class="weather-icon-small">
                    <div class="main-temp-forecast">${day.day.maxtemp_c}°C</div>
                    <div class="min-temp-forecast">${day.day.mintemp_c}°</div>
                </div>
                <div class="condition-forecast">${day.day.condition.text}</div>
            </div>
        `;
        weatherContainer.innerHTML += card;
    }
}

findBtn.addEventListener("click", () => {
    const city = searchInput.value.trim();
    if (city) getWeather(city);
});

searchInput.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') {
        const city = searchInput.value.trim();
        if (city) getWeather(city);
    }
});

getWeather(); 