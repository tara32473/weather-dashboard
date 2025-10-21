// Mock fetch for testing
global.fetch = jest.fn();

// Mock localStorage
const localStorageMock = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    clear: jest.fn()
};
global.localStorage = localStorageMock;

// Import the WeatherAPI class
const WeatherAPI = require('../weather.js');

describe('WeatherAPI', () => {
    let weatherAPI;

    beforeEach(() => {
        // Clear all mocks before each test
        jest.clearAllMocks();
        // Reset localStorage mock to default behavior
        localStorageMock.getItem = jest.fn(() => null);
        localStorageMock.setItem = jest.fn();
        weatherAPI = new WeatherAPI();
    });

    describe('API Key Management', () => {
        test('should initialize with default DEMO_KEY when localStorage is empty', () => {
            expect(weatherAPI.apiKey).toBeDefined();
            expect(typeof weatherAPI.apiKey).toBe('string');
        });

        test('should allow setting a new API key', () => {
            const newKey = 'new_key_456';
            weatherAPI.setApiKey(newKey);
            expect(weatherAPI.apiKey).toBe(newKey);
        });

        test('should have getApiKey method', () => {
            const key = weatherAPI.getApiKey();
            expect(typeof key).toBe('string');
        });
    });

    describe('getCurrentWeather', () => {
        test('should fetch current weather successfully', async () => {
            const mockWeatherData = {
                name: 'London',
                main: { temp: 15, humidity: 70 },
                weather: [{ description: 'cloudy' }]
            };

            global.fetch.mockResolvedValueOnce({
                ok: true,
                status: 200,
                json: async () => mockWeatherData
            });

            const result = await weatherAPI.getCurrentWeather('London');
            expect(result).toEqual(mockWeatherData);
            expect(global.fetch).toHaveBeenCalledWith(
                expect.stringContaining('weather?q=London')
            );
        });

        test('should handle 404 city not found error', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 404,
                statusText: 'Not Found'
            });

            await expect(weatherAPI.getCurrentWeather('InvalidCity'))
                .rejects.toThrow('City not found');
        });

        test('should handle 401 invalid API key error', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 401,
                statusText: 'Unauthorized'
            });

            await expect(weatherAPI.getCurrentWeather('London'))
                .rejects.toThrow('Invalid API key');
        });

        test('should handle 429 rate limit error', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 429,
                statusText: 'Too Many Requests'
            });

            await expect(weatherAPI.getCurrentWeather('London'))
                .rejects.toThrow('API rate limit exceeded');
        });

        test('should handle network errors', async () => {
            global.fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

            await expect(weatherAPI.getCurrentWeather('London'))
                .rejects.toThrow('Network error');
        });

        test('should handle general API errors', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                statusText: 'Internal Server Error'
            });

            await expect(weatherAPI.getCurrentWeather('London'))
                .rejects.toThrow('Failed to fetch weather data');
        });
    });

    describe('getForecast', () => {
        test('should fetch forecast successfully', async () => {
            const mockForecastData = {
                list: [
                    { dt: 1234567890, main: { temp: 15 } }
                ]
            };

            global.fetch.mockResolvedValueOnce({
                ok: true,
                status: 200,
                json: async () => mockForecastData
            });

            const result = await weatherAPI.getForecast('London');
            expect(result).toEqual(mockForecastData);
            expect(global.fetch).toHaveBeenCalledWith(
                expect.stringContaining('forecast?q=London')
            );
        });

        test('should handle 404 error for forecast', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 404,
                statusText: 'Not Found'
            });

            await expect(weatherAPI.getForecast('InvalidCity'))
                .rejects.toThrow('City not found');
        });

        test('should handle rate limit for forecast', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 429,
                statusText: 'Too Many Requests'
            });

            await expect(weatherAPI.getForecast('London'))
                .rejects.toThrow('API rate limit exceeded');
        });

        test('should handle network errors for forecast', async () => {
            global.fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

            await expect(weatherAPI.getForecast('London'))
                .rejects.toThrow('Network error');
        });
    });

    describe('Helper Methods', () => {
        test('should generate correct icon URL', () => {
            const url = weatherAPI.getIconUrl('10d');
            expect(url).toBe('https://openweathermap.org/img/wn/10d@2x.png');
        });

        test('should generate icon URL with custom size', () => {
            const url = weatherAPI.getIconUrl('10d', '@4x');
            expect(url).toBe('https://openweathermap.org/img/wn/10d@4x.png');
        });

        test('should format temperature by rounding', () => {
            expect(weatherAPI.formatTemperature(15.7)).toBe(16);
            expect(weatherAPI.formatTemperature(15.2)).toBe(15);
            expect(weatherAPI.formatTemperature(-5.5)).toBe(-5);
        });

        test('should format date correctly', () => {
            const timestamp = 1609459200; // Jan 1, 2021 00:00:00 UTC
            const formatted = weatherAPI.formatDate(timestamp);
            expect(formatted).toMatch(/Jan/);
            expect(formatted).toMatch(/1/);
        });
    });

    describe('processForecastData', () => {
        test('should process forecast data and return 5 daily forecasts', () => {
            const mockForecastData = {
                list: [
                    { dt: 1609459200, main: { temp: 10 }, weather: [{}], wind: {} }, // Day 1, 00:00
                    { dt: 1609502400, main: { temp: 15 }, weather: [{}], wind: {} }, // Day 1, 12:00
                    { dt: 1609545600, main: { temp: 12 }, weather: [{}], wind: {} }, // Day 2, 00:00
                    { dt: 1609588800, main: { temp: 16 }, weather: [{}], wind: {} }, // Day 2, 12:00
                    { dt: 1609632000, main: { temp: 11 }, weather: [{}], wind: {} }, // Day 3, 00:00
                    { dt: 1609675200, main: { temp: 17 }, weather: [{}], wind: {} }, // Day 3, 12:00
                    { dt: 1609718400, main: { temp: 13 }, weather: [{}], wind: {} }, // Day 4, 00:00
                    { dt: 1609761600, main: { temp: 18 }, weather: [{}], wind: {} }, // Day 4, 12:00
                    { dt: 1609804800, main: { temp: 14 }, weather: [{}], wind: {} }, // Day 5, 00:00
                    { dt: 1609848000, main: { temp: 19 }, weather: [{}], wind: {} }, // Day 5, 12:00
                ]
            };

            const result = weatherAPI.processForecastData(mockForecastData);
            
            expect(result).toHaveLength(5);
            // Should prefer noon times
            expect(result[0].main.temp).toBe(15); // First day, noon
            expect(result[1].main.temp).toBe(16); // Second day, noon
        });

        test('should handle forecast with less than 5 days', () => {
            const mockForecastData = {
                list: [
                    { dt: 1609459200, main: { temp: 10 }, weather: [{}], wind: {} },
                    { dt: 1609545600, main: { temp: 15 }, weather: [{}], wind: {} },
                ]
            };

            const result = weatherAPI.processForecastData(mockForecastData);
            expect(result).toHaveLength(2);
        });

        test('should handle empty forecast list', () => {
            const mockForecastData = { list: [] };
            const result = weatherAPI.processForecastData(mockForecastData);
            expect(result).toHaveLength(0);
        });
    });
});
