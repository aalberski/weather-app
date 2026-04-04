import './styles.css';
import greeting from './modules/greeting';

const weatherKey = 'K9HWJ9QFLB3VB2FSHS38CA68D';
const gifKey = 'vniRgfCmM2kYnnMvMDJcfag98EYAEBme';

const img = document.querySelector('img');


async function getWeather(location) {
    try{
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${weatherKey}`);
        const data = await response.json();
        return data.currentConditions;
    }
    catch(error){
        console.error(error);
        return error;
    }
}

async function getBackground(weather){
    try{
        const response = await fetch(`https://api.giphy.com/v1/gifs/translate?api_key=${gifKey}&s=${weather}`)
        const gifData = await response.json();
        img.src = gifData.data.images.original.url;
    }
    catch(error){
        console.error(error);
    }
}

async function updatePage(location){
    try{
        const cityTitle = document.getElementById('city-title');
        const temperature = document.getElementById('temperature');
        const feelsLike = document.getElementById('feels-like');
        const wind = document.getElementById('wind');
        const humidity = document.getElementById('humidity');

        cityTitle.textContent = location;

        const weatherData = await getWeather(location);

        temperature.textContent = Math.round(weatherData.temp) + "\u00B0F";
        feelsLike.textContent = "Feels like: " + Math.round(weatherData.feelslike) + "\u00B0F";
        wind.textContent = "Wind: " + Math.round(weatherData.windspeed) + " MPH";
        humidity.textContent = "Humidity: " + Math.round(weatherData.humidity) + "%";

        getBackground(weatherData.conditions);
    }
    catch(error){
        console.error(error)
    }
}


const form = document.getElementById('weather-form');

form.addEventListener('submit', async (e) =>{
    e.preventDefault();
    const location = document.getElementById('location').value;
    await updatePage(location);
})