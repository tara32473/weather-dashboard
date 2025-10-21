// Main Application
class WeatherDashboard {
    constructor() {
        this.weatherAPI = new WeatherAPI();
        this.initElements();
        this.attachEventListeners();
        this.checkApiKey();
    }

    initElements() {
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.errorMessage = document.getElementById('errorMessage');
        this.currentWeather = document.getElementById('currentWeather');
        this.forecast = document.getElementById('forecast');
    }

    attachEventListeners() {
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
    }

    checkApiKey() {
        const apiKey = this.weatherAPI.getApiKey();
        if (apiKey === 'DEMO_KEY') {
            this.showError('Please configure your OpenWeatherMap API key. See README.md for instructions.');
        }
    }

    async handleSearch() {
        const city = this.cityInput.value.trim();
        
        if (!city) {
            this.showError('Please enter a city name.');
            return;
        }

        this.hideError();
        this.showLoading();

        try {
            const [currentWeather, forecastData] = await Promise.all([
                this.weatherAPI.getCurrentWeather(city),
                this.weatherAPI.getForecast(city)
            ]);

            this.displayCurrentWeather(currentWeather);
            this.displayForecast(forecastData);
        } catch (error) {
            this.showError(error.message);
            this.hideWeather();
        }
    }

    showLoading() {
        this.searchBtn.innerHTML = '<span class="loading"></span>';
        this.searchBtn.disabled = true;
    }

    hideLoading() {
        this.searchBtn.innerHTML = 'Search';
        this.searchBtn.disabled = false;
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.add('show');
        this.hideLoading();
    }

    hideError() {
        this.errorMessage.classList.remove('show');
    }

    hideWeather() {
        this.currentWeather.classList.remove('show');
        this.forecast.innerHTML = '';
    }

    displayCurrentWeather(data) {
        const html = `
            <div class="city-name">${data.name}, ${data.sys.country}</div>
            <div class="weather-main">
                <div>
                    <div class="temperature">${this.weatherAPI.formatTemperature(data.main.temp)}°C</div>
                    <div class="weather-description">${data.weather[0].description}</div>
                </div>
                <img src="${this.weatherAPI.getIconUrl(data.weather[0].icon, '@4x')}" 
                     alt="${data.weather[0].description}" 
                     class="weather-icon-large">
            </div>
            <div class="weather-details">
                <div class="detail-item">
                    <div class="detail-label">Feels Like</div>
                    <div class="detail-value">${this.weatherAPI.formatTemperature(data.main.feels_like)}°C</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Humidity</div>
                    <div class="detail-value">${data.main.humidity}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Wind Speed</div>
                    <div class="detail-value">${data.wind.speed} m/s</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Pressure</div>
                    <div class="detail-value">${data.main.pressure} hPa</div>
                </div>
            </div>
        `;
        
        this.currentWeather.innerHTML = html;
        this.currentWeather.classList.add('show');
        this.hideLoading();
    }

    displayForecast(data) {
        const dailyForecasts = this.weatherAPI.processForecastData(data);
        
        const forecastHTML = dailyForecasts.map(day => `
            <div class="forecast-card">
                <div class="forecast-date">${this.weatherAPI.formatDate(day.dt)}</div>
                <img src="${this.weatherAPI.getIconUrl(day.weather[0].icon)}" 
                     alt="${day.weather[0].description}" 
                     class="forecast-icon">
                <div class="forecast-temp">${this.weatherAPI.formatTemperature(day.main.temp)}°C</div>
                <div class="forecast-description">${day.weather[0].description}</div>
                <div class="forecast-details">
                    <div>💧 ${day.main.humidity}%</div>
                    <div>💨 ${day.wind.speed} m/s</div>
                </div>
            </div>
        `).join('');
        
        this.forecast.innerHTML = forecastHTML;
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherDashboard();
});
