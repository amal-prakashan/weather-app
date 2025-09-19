
const weatherForm = document.getElementById('weatherForm');
const userInput = document.getElementById('userInput');
const card = document.querySelector('.card');
const errorMsg = document.getElementById('errorMsg');
const loader = document.getElementById('loader');
const apiKey = 'your API key';

weatherForm.addEventListener("submit", async event => {

  event.preventDefault();

  const city = userInput.value;
  
  if(city){

    loader.style.display = "block";
    card.style.display = "none";
    errorMsg.textContent = '';

    try{
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
    }
    catch(error){
      console.error(error);
      displayError(error);
    }
    finally{
      loader.style.display = "none";
    }
  }
  else{
    displayError("Please Enter City");
  }
})

async function getWeatherData(city){
  
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const response = await fetch(apiUrl);
  if(!response.ok){
    throw new Error("Could not Fetch Data");
  }

  return await response.json();
}

function displayWeatherInfo(data){
  
  errorMsg.textContent = '';
  console.log(data);

  const {name: city, 
         main: {temp, humidity}, 
         weather: [{description, id}], 
         wind: {speed, deg},
         sys: {sunrise, sunset}, 
         timezone} = data;
 
  const cityName = document.getElementById('cityName').textContent = city;
  const temperature = document.getElementById('temperature').textContent = `${(temp - 273.15).toFixed(0)}°C`;
  const humidityPercentage = document.getElementById('humidity').innerHTML = `${humidity}<span style="font-size: 1rem;
                                                                                         margin-left: 2px;">%</span>`;
  const weatherDesc = document.getElementById('weatherDescHeading').textContent = description;
  const weatherEmoji = document.getElementById('weatherEmoji').textContent = displayWeatherEmoji(id);
  const wind = document.getElementById('windSpeed').textContent = `${speed} m/s (${displayWindDirection(deg)})`;
  const sunriseTime = document.getElementById('sunriseTime').textContent = secondsTotime(sunrise, timezone);
  const sunsetTime = document.getElementById('sunsetTime').textContent = secondsTotime(sunset, timezone);

  card.style.display = "flex";
}

function displayWeatherEmoji(id){
  
  if (id >= 200 && id < 300) {
    return "⛈️"; // Thunderstorm
  } else if (id >= 300 && id < 400) {
    return "🌦️"; // Drizzle
  } else if (id >= 500 && id < 600) {
    if (id === 500) return "🌦️"; // light rain
    if (id === 511) return "🌨️"; // freezing rain
    return "🌧️"; // moderate/heavy rain
  } else if (id >= 600 && id < 700) {
    if (id === 600) return "🌨️"; // light snow
    if (id === 611 || id === 612) return "🌧️❄️"; // sleet
    return "❄️"; // snow
  } else if (id >= 700 && id < 800) {
    if (id === 701 || id === 741) return "🌫️"; // mist/fog
    if (id === 781) return "🌪️"; // tornado
    return "🌫️"; // other atmosphere
  } else if (id === 800) {
    return "☀️"; // Clear
  } else if (id === 801) {
    return "🌤️"; // few clouds
  } else if (id === 802) {
    return "⛅"; // scattered clouds
  } else if (id === 803) {
    return "🌥️"; // broken clouds
  } else if (id === 804) {
    return "☁️"; // overcast
  } else {
    return "🌎❔"; // unknown
  }
}

function displayWindDirection(deg){
  
  const direction = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

  const index = Math.round((deg / 45) % 8)
  
  return direction[index];
}

function secondsTotime(seconds, timezone){
  
  const date = new Date((seconds + timezone) * 1000);
  
  let hours = date.getUTCHours();
  let minutes = date.getUTCMinutes();
  const meridian = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0")

  return `${hours}:${minutes} ${meridian}`;

}

function displayError(message){

  card.style.display = "none";
  errorMsg.textContent = message;
}
