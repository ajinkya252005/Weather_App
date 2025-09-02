# Simple Weather App

A clean and simple web application that provides the current weather forecast for any city in the world. This project uses the OpenWeatherMap API to fetch real-time weather data based on user input.

---

## Features

* **Real-time Data**: Fetches current temperature, humidity, wind speed, and weather description.
* **Dynamic Icons**: Displays an icon based on the temperature (hot, normal, or cold).
* **Global Search**: Uses a Geocoding API to accurately find locations worldwide.
* **Clean UI**: A responsive and user-friendly interface built with plain HTML and CSS.

---

## Tech Stack

* **HTML5**
* **CSS3** (Custom Properties, Flexbox)
* **JavaScript (ES6+)** (Async/Await, Fetch API)

---

## Setup and Configuration

To run this project locally, you'll need to configure your API key and add image sources.

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/ajinkya252005/Weather_App.git](https://github.com/ajinkya252005/Weather_App.git)
    ```

2.  **Get an API Key:**
    * Sign up for a free account on [OpenWeatherMap](https://openweathermap.org/api) to get your personal API key.

3.  **Add Your API Key:**
    * Open the `script.js` file.
    * Find the line with the `apiid` variable (around line 3).
    * Replace `'YOUR_API_KEY_HERE'` with the key you obtained from OpenWeatherMap.
    ```javascript
    let apiid = 'YOUR_API_KEY_HERE';  //enter your API id
    ```

4.  **Add Icon Image Sources:**
    * In the `script.js` file, navigate to the `if/else if/else` block at the end of the event listener (around line 90).
    * Enter the direct links to the images you want to use for hot, normal, and cold weather.

5.  **Run the Project:**
    * Due to browser security policies (CORS), you cannot open the `index.html` file directly.
    * You must serve the files using a local server. The easiest way is with the **Live Server** extension in Visual Studio Code.
    * Right-click `index.html` and select "Open with Live Server".

---

## How to Use

1.  Open the application in your browser using a live server.
2.  Enter a city name (e.g., "Nashik").
3.  Enter the corresponding full country name (e.g., "India").
4.  Click the "Get Weather" button to see the current forecast.

---

## Acknowledgments

* Weather data provided by [OpenWeatherMap API](https://openweathermap.org/api).