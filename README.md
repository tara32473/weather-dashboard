# Weather Dashboard

A responsive web application for checking current weather conditions and 5-day forecasts for any city worldwide.

## Features

- 🌤️ **Current Weather Display**: View real-time weather conditions including temperature, humidity, wind speed, and pressure
- 📅 **5-Day Forecast**: See weather predictions for the next 5 days
- 🔍 **City Search**: Search for weather data by city name
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🚨 **Error Handling**: Robust error handling for network issues, invalid cities, and API rate limits
- 🎨 **Visual Weather Icons**: Display weather conditions with intuitive icons

## Setup Instructions

### 1. Get an OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API Keys section in your account
4. Copy your API key

### 2. Configure the Application

Open `weather.js` and replace the `DEMO_KEY` in the `getApiKey()` method with your actual API key:

```javascript
getApiKey() {
    const storedKey = localStorage.getItem('openweather_api_key');
    if (storedKey) {
        return storedKey;
    }
    return 'YOUR_API_KEY_HERE'; // Replace DEMO_KEY with your actual key
}
```

Alternatively, you can set the API key via browser console:

```javascript
localStorage.setItem('openweather_api_key', 'YOUR_API_KEY_HERE');
```

### 3. Run the Application

Simply open `index.html` in a web browser. No build process or server required!

For development with live reload, you can use a simple HTTP server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Usage

1. Enter a city name in the search bar (e.g., "London", "New York", "Tokyo")
2. Click the "Search" button or press Enter
3. View the current weather conditions and 5-day forecast

## Architecture

The application is built with vanilla JavaScript and consists of three main components:

### `weather.js` - Weather API Module
- Handles all API communication with OpenWeatherMap
- Manages API key configuration
- Provides error handling for various API scenarios (rate limits, network errors, invalid keys)
- Processes and formats weather data

### `app.js` - Main Application
- Manages the user interface and user interactions
- Coordinates between UI elements and the Weather API module
- Handles search functionality and data display

### `styles.css` - Styling
- Responsive design with mobile-first approach
- Modern, clean interface with gradient backgrounds
- Smooth transitions and hover effects

## Error Handling

The application handles various error scenarios:

- **Network Errors**: Alerts users when internet connection is unavailable
- **Invalid API Key**: Prompts users to configure a valid API key
- **City Not Found**: Provides feedback when an invalid city name is entered
- **Rate Limiting**: Informs users when API rate limits are exceeded
- **General API Errors**: Catches and displays any unexpected API errors

## Browser Compatibility

The application works on all modern browsers that support:
- ES6 JavaScript (async/await, classes)
- Fetch API
- CSS Grid and Flexbox
- LocalStorage

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Testing

To run the tests:

```bash
npm install
npm test
```

Tests cover:
- API error handling (network errors, rate limits, invalid responses)
- Data formatting and processing
- Forecast data aggregation
- Temperature conversions

## Project Structure

```
weather-dashboard/
├── index.html          # Main HTML file
├── styles.css          # Application styles
├── weather.js          # Weather API module
├── app.js              # Main application logic
├── tests/              # Test files
│   └── weather.test.js # Unit tests
├── package.json        # Project dependencies
└── README.md           # This file
```

## API Reference

This application uses the [OpenWeatherMap API](https://openweathermap.org/api):

- **Current Weather API**: `/weather` endpoint for current conditions
- **5-Day Forecast API**: `/forecast` endpoint for forecast data

API features used:
- Temperature in Celsius
- Weather icons
- Wind speed, humidity, and pressure data
- City-based search

## Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests as needed
5. Submit a pull request

## Future Enhancements

Potential features for future development:
- Save favorite cities
- Geolocation support
- Weather alerts and notifications
- Multiple unit systems (Fahrenheit/Celsius)
- Historical weather data
- Weather maps integration
- Dark/light theme toggle

## License

MIT License - feel free to use this project for learning or production purposes.

## Troubleshooting

### "Invalid API key" error
- Ensure you've configured your OpenWeatherMap API key correctly
- Verify your API key is active (new keys can take a few hours to activate)

### "City not found" error
- Check the spelling of the city name
- Try including the country code (e.g., "London,UK")

### No weather data displayed
- Check browser console for detailed error messages
- Verify your internet connection
- Ensure the OpenWeatherMap API is accessible from your network
