// Weather API Module
class WeatherAPI {
    constructor() {
        // API key should be configured by the user
        this.apiKey = this.getApiKey();
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
        this.iconUrl = 'https://openweathermap.org/img/wn';
    }

    getApiKey() {
        // Try to get API key from localStorage (for user configuration)
        const storedKey = localStorage.getItem('openweather_api_key');
        if (storedKey) {
            return storedKey;
        }
        // Default demo key (users should replace this)
        return 'DEMO_KEY';
    }

    setApiKey(key) {
        this.apiKey = key;
        localStorage.setItem('openweather_api_key', key);
    }

    async getCurrentWeather(city) {
        try {
            const url = `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${this.apiKey}`;
            const response = await fetch(url);
            
            if (response.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            }
            
            if (response.status === 401) {
                throw new Error('Invalid API key. Please configure a valid OpenWeatherMap API key.');
            }
            
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('City not found. Please check the city name and try again.');
                }
                throw new Error(`Failed to fetch weather data: ${response.statusText}`);
            }
            
            return await response.json();
        } catch (error) {
            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('Network error. Please check your internet connection.');
            }
            throw error;
        }
    }

    async getForecast(city) {
        try {
            const url = `${this.baseUrl}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${this.apiKey}`;
            const response = await fetch(url);
            
            if (response.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            }
            
            if (response.status === 401) {
                throw new Error('Invalid API key. Please configure a valid OpenWeatherMap API key.');
            }
            
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('City not found. Please check the city name and try again.');
                }
                throw new Error(`Failed to fetch forecast data: ${response.statusText}`);
            }
            
            return await response.json();
        } catch (error) {
            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('Network error. Please check your internet connection.');
            }
            throw error;
        }
    }

    getIconUrl(iconCode, size = '@2x') {
        return `${this.iconUrl}/${iconCode}${size}.png`;
    }

    formatTemperature(temp) {
        return Math.round(temp);
    }

    formatDate(timestamp) {
        const date = new Date(timestamp * 1000);
        return date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
    }

    processForecastData(forecastData) {
        // Group forecast data by day and get one entry per day (at noon)
        const dailyForecasts = {};
        
        forecastData.list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dateKey = date.toDateString();
            const hour = date.getHours();
            
            // Try to get the forecast around noon (12:00)
            if (!dailyForecasts[dateKey] || Math.abs(hour - 12) < Math.abs(new Date(dailyForecasts[dateKey].dt * 1000).getHours() - 12)) {
                dailyForecasts[dateKey] = item;
            }
        });
        
        // Convert to array and take first 5 days
        return Object.values(dailyForecasts).slice(0, 5);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WeatherAPI;
}
