const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const cityName =
document.getElementById("cityName");

const temperature =
document.getElementById("temperature");

const humidity =
document.getElementById("humidity");

const wind =
document.getElementById("wind");

const condition =
document.getElementById("condition");

const errorMessage =
document.getElementById("errorMessage");

/* FUNCTION */

async function getWeather(city){

try{

errorMessage.textContent = "";

const response = await fetch(

`https://wttr.in/${city}?format=j1`

);

const data = await response.json();

console.log(data);

/* WEATHER DATA */

cityName.textContent =
city;

temperature.textContent =
`Temperature: ${data.current_condition[0].temp_C} °C`;

humidity.textContent =
`Humidity: ${data.current_condition[0].humidity}%`;

wind.textContent =
`Wind Speed: ${data.current_condition[0].windspeedKmph} km/h`;

condition.textContent =
`Condition: ${data.current_condition[0].weatherDesc[0].value}`;

}

catch(error){

console.log(error);

errorMessage.textContent =
"City not found";

}

}

/* BUTTON */

searchBtn.addEventListener("click",()=>{

const city =
cityInput.value.trim();

if(city !== ""){

getWeather(city);

}

});