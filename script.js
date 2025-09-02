let cityNameText="", countryNameText="";
const errorMessage = document.getElementById('error-message');
let apiid = 'Your_API_ID';  //enter your API id 

async function getLoc(cityNameText,countryNameText) {

        let countryData = await fetch('countryCode.json').then(response => response.json());
        let countryPair = Object.entries(countryData).find(([countryCode,name]) => name.toLowerCase() === countryNameText.toLowerCase());
        if(!countryPair){
            errorMessage.textContent = 'Country Name Not Found';
            errorMessage.classList.remove('hidden');
            return;
        }
        countryCode = countryPair[0];
        
        const geoApiUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${cityNameText},${countryCode}&limit=1&appid=${apiid}`;
    
        try {
        const response = await fetch(geoApiUrl);
        const data = await response.json();

        if (data.length === 0) {
            errorMessage.textContent = `Could not find location for "${cityNameText}, ${countryNameText}"`;
            errorMessage.classList.remove('hidden');
            return null;
        }

        const location = data[0];
        console.log("Found location:", location);
        return { lat: location.lat, lon: location.lon };
    } catch (error) {
        errorMessage.textContent = 'Problem Loading Data.';
        errorMessage.classList.remove('hidden');
        return null;
    }
}
let inputButton = document.querySelector("#get-weather-btn");
inputButton.addEventListener("click",async ()=>{
    let cityName = document.querySelector("#city-input");
    let countryName = document.querySelector("#country-input");
    if(!errorMessage.classList.contains('hidden')){
            errorMessage.classList.add('hidden');
    }
    cityNameText = cityName.value;
    countryNameText = countryName.value;
    if(cityNameText=="" || countryNameText==""){
        errorMessage.textContent = 'Please enter all information';
        errorMessage.classList.remove('hidden');
        return;
    }
    
    let locList = await getLoc(cityNameText,countryNameText);
    if (locList) {
        console.log("Success! City lon:", locList.lon, " City lat:", locList.lat);
        const getWeatherData = `https://api.openweathermap.org/data/2.5/weather?lat=${locList.lat}&lon=${locList.lon}&appid=${apiid}`;
        try {
            const response = await fetch(getWeatherData);
            const weatherData = await response.json();

            if (weatherData.length === 0) {
                errorMessage.textContent = `Could not find weather data for "${cityNameText}, ${countryNameText}"`;
                errorMessage.classList.remove('hidden');
                return null;
            }
            console.log(weatherData);
            if(!errorMessage.classList.contains('hidden')){
                errorMessage.classList.add('hidden');
            }
            let landingPage = document.querySelector(".input-section");
            landingPage.classList.add('hidden');
            let weatherDataPage = document.querySelector(".weather-result");
            weatherDataPage.classList.remove('hidden');
            let displayCity = document.querySelector("#result-city-country");
            displayCity.textContent = cityNameText + "," + countryNameText;
            let temperature = document.querySelector("#result-temp");
            temperature.textContent = (weatherData.main.temp - 273).toFixed(1) + "°C";
            let description = document.querySelector("#result-description");
            description.textContent = weatherData.weather[0].description;
            let resultHumidity = document.querySelector("#result-humidity");
            resultHumidity.textContent = weatherData.main.humidity + "%";
            let windSpeed = document.querySelector("#result-wind");
            windSpeed.textContent = weatherData.wind.speed + "m/s";
            let image = document.querySelector("#weather-icon");
            if((weatherData.main.temp - 273).toFixed(1) >= 30){
                image.src = ''; //enter image source
                image.alt = 'Hot Weather';
            }
            else if((weatherData.main.temp - 273).toFixed(1) >= 10 && (weatherData.main.temp - 273).toFixed(1)<30){
                image.src = ''; //enter image source
                image.alt = 'Normal Weather';
            }
            else{
                image.src = ''; //enter image source
                image.alt = 'Cold Weather';
            }
        } catch (error) {
            errorMessage.textContent = 'Problem Loading data.';
            errorMessage.classList.remove('hidden');
            return null;
        }
    } else {
        console.log("Failed to get codes. Error message is displayed to the user.");
    }
});

