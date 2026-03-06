import axios from 'axios';
import { getUserLocation } from './components/location.js';
import {getForecast, getWeather,} from './components/weatherApi.js';
import {getGeoLocationCoords} from "./components/openweatherapi";
import {setBackground} from "./helpers/dateHelper";

let location = localStorage.getItem("location") || getUserLocation();
localStorage.setItem("location", location);

document.getElementById("change-location").addEventListener("click", () => {
updateLocation(getUserLocation());
})
document.getElementById("showWeatherForMyLocation").addEventListener("click", async () => {
    if(!navigator.geolocation){
        return alert("vas browser ne dozvoljava geolokaciju");
    }
    navigator.geolocation.getCurrentPosition(async (position)  => {
       const lat = position.coords.latitude;
       const lon = position.coords.longitude;

       let coords  = await getGeoLocationCoords(lat, lon);
       let cityName = coords.data[0]['name'];
       if(cityName.includes("Municipiality")) {
          cityName = cityName.replace("Municipality", "");
       }
       updateLocation(cityName);

    })
})
    const response = await getWeather(location);
    let cardDiv = document.getElementById("card");
    let city = document.getElementById("city-name");
    city.innerText = response.data.location.name;

    setBackground(response.data.current.condition.text);

    let tempCity = document.getElementById("temperature");
    tempCity.innerText = response.data.current.temp_c + " °C";
    let conditionCity = document.getElementById("condition");
    conditionCity.innerText = response.data.current.condition.text;
    console.log(response.data);


const forecastResponse =  await  getForecast(3, location);
let forecastDiv =document.getElementById("forecast-container");
forecastDiv.innerHTML = "";
for(let forecast of forecastResponse.data.forecast.forecastday) {

    let card = document.createElement("div");
    card.classList.add("forecast-card");

    card.innerHTML = `
    <h3>${forecast.date}</h3>
    <p>🌡 ${forecast.day.maxtemp_c}°C</p>
    <p>❄ ${forecast.day.mintemp_c}°C</p> 
   `
    forecastDiv.appendChild(card);

}

function updateLocation(newLocation) {
    location= newLocation;
    localStorage.setItem("location", newLocation);
}